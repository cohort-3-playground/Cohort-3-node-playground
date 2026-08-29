const mongoose = require('mongoose');

const notesSchema = mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true, minlength: { value: 20, message: "Enter atleast 20 characters" } }
});

const NotesModel = mongoose.model("notes", notesSchema);

module.exports = NotesModel;