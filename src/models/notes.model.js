// Models used for interacting with DB

const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
});

const NotesModel = mongoose.model("notes", noteSchema);

module.exports = NotesModel;