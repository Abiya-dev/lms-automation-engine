const express = require('express');
const router = express.Router();
const db = require('../db');

// Login by email
router.get('/login', (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ error: 'Email required' });
  db.query('SELECT * FROM students WHERE email = ?', [email], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) return res.json({ error: 'Not found' });
    res.json(result[0]);
  });
});

// Register a new student
router.post('/register', (req, res) => {
  const { name, email, track_id } = req.body;
  const sql = 'INSERT INTO students (name, email, selected_track) VALUES (?, ?, ?)';
  db.query(sql, [name, email, track_id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    const studentId = result.insertId;

    const lessonSql = `
      SELECT ml.id FROM micro_lessons ml
      JOIN modules m ON ml.module_id = m.id
      WHERE m.track_id = ?
      ORDER BY m.sequence_order, ml.sequence_order
    `;
    db.query(lessonSql, [track_id], (err2, lessons) => {
      if (err2) return res.status(500).json({ error: err2.message });

      if (lessons.length === 0) {
        return res.status(500).json({ error: 'No lessons found for this track' });
      }

      // Insert progress one by one to avoid bulk insert issues
      let completed = 0;
      lessons.forEach((lesson, index) => {
        const status = index === 0 ? 'unlocked' : 'locked';
        db.query(
          'INSERT INTO progress (student_id, lesson_id, status) VALUES (?, ?, ?)',
          [studentId, lesson.id, status],
          (err3) => {
            if (err3) return res.status(500).json({ error: err3.message });
            completed++;
            if (completed === lessons.length) {
              res.json({ message: 'Student registered!', studentId });
            }
          }
        );
      });
    });
  });
});

// Get student by id
router.get('/:id', (req, res) => {
  db.query('SELECT * FROM students WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0]);
  });
});

module.exports = router;