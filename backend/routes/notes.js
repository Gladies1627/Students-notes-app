const express = require('express');
const Note = require('../models/Note');
console.log('Note model:', Note);
const router = express.Router();

// Your routes here, e.g.:
router.get('/', async (req, res) => {
  const yearNum = Number(req.query.year);
  const semesterNum = Number(req.query.semester);

  try {
    const notes = await Note.find({ year: yearNum, semester: semesterNum });
    res.json(notes);
  } catch (err) {
    console.error("Error fetching notes:", err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
