const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  year: { type: Number, required: true },
  semester: { type: Number, required: true },
  subject: { type: String, required: true },
  content: { type: String, required: true },
});

module.exports = mongoose.model('Note', noteSchema);
