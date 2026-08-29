const mongoose = require('mongoose');

const notesSchema = mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true, minlength: [20, "Enter at least 20 characters"] }
});

const NotesModel = mongoose.model("notes", notesSchema);

module.exports = NotesModel;

