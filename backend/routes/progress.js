const express = require('express');
const router = express.Router();
const db = require('../db');

// Get progress for a student
router.get('/:studentId', (req, res) => {
  const sql = `
    SELECT p.*, ml.title, ml.sequence_order, ml.module_id
    FROM progress p
    JOIN micro_lessons ml ON p.lesson_id = ml.id
    WHERE p.student_id = ?
  `;
  db.query(sql, [req.params.studentId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// Complete a lesson → auto unlock next
router.post('/complete', (req, res) => {
  const { student_id, lesson_id } = req.body;

  // Mark current lesson as done
  db.query(
    'UPDATE progress SET status = "done", completed_at = NOW() WHERE student_id = ? AND lesson_id = ?',
    [student_id, lesson_id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });

      // Find next lesson in same module
      const nextSql = `
        SELECT ml2.id FROM micro_lessons ml1
        JOIN micro_lessons ml2 ON ml1.module_id = ml2.module_id
        WHERE ml1.id = ? AND ml2.sequence_order = ml1.sequence_order + 1
      `;
      db.query(nextSql, [lesson_id], (err2, next) => {
        if (err2) return res.status(500).json({ error: err2.message });

        if (next.length > 0) {
          // Unlock next lesson
          db.query(
            'UPDATE progress SET status = "unlocked" WHERE student_id = ? AND lesson_id = ?',
            [student_id, next[0].id],
            (err3) => {
              if (err3) return res.status(500).json({ error: err3.message });
              res.json({ message: 'Lesson complete! Next lesson unlocked.', nextLesson: next[0].id });
            }
          );
        } else {
          res.json({ message: 'All lessons in module complete! Take the quiz.', quizReady: true });
        }
      });
    }
  );
});

// Save quiz result → unlock next module
router.post('/quiz', (req, res) => {
  const { student_id, module_id, passed } = req.body;

  db.query(
    'INSERT INTO quiz_results (student_id, module_id, passed) VALUES (?, ?, ?)',
    [student_id, module_id, passed],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });

      if (passed) {
        // Find first lesson of next module in same track
        const nextModSql = `
          SELECT ml.id FROM modules m
          JOIN modules m2 ON m.track_id = m2.track_id
          JOIN micro_lessons ml ON ml.module_id = m.id
          WHERE m2.id = ? AND m.sequence_order = m2.sequence_order + 1
          AND ml.sequence_order = 1
        `;
        db.query(nextModSql, [module_id], (err2, next) => {
          if (err2) return res.status(500).json({ error: err2.message });
          if (next.length > 0) {
            db.query(
              'UPDATE progress SET status = "unlocked" WHERE student_id = ? AND lesson_id = ?',
              [student_id, next[0].id],
              (err3) => {
                if (err3) return res.status(500).json({ error: err3.message });
                res.json({ message: 'Quiz passed! Next module unlocked.' });
              }
            );
          } else {
            res.json({ message: 'Track complete! Congratulations!' });
          }
        });
      } else {
        res.json({ message: 'Quiz submitted.' });
      }
    }
  );
});

module.exports = router;