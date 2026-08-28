const express = require('express');
const { getNotes, createNotes, updateNotes, deleteNotes } = require("./controllers/notes.controller");
const app = express();

// GET
app.get("/notes", getNotes)

// POST
app.post("/notes", createNotes)

// PUT 
app.put("/notes/:id", updateNotes)

// DELETE
app.delete("/notes", deleteNotes)

module.exports = app;

