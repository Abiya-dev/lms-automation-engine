const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all modules for a track
router.get('/track/:trackId', (req, res) => {
  db.query('SELECT * FROM modules WHERE track_id = ? ORDER BY sequence_order', [req.params.trackId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// Get all lessons for a module
router.get('/:moduleId/lessons', (req, res) => {
  db.query('SELECT * FROM micro_lessons WHERE module_id = ? ORDER BY sequence_order', [req.params.moduleId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// Get all tracks
router.get('/tracks/all', (req, res) => {
  db.query('SELECT * FROM tracks', (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

module.exports = router;