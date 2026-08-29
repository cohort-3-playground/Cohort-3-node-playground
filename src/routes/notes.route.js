const express = require('express');
const route = express.Router();
const { getNotes, createNotes, updateNotes, deleteNotes } = require('../controllers/notes.controller');

route.get("/all", getNotes);
route.post("/create", createNotes);
route.put("/update/:id", updateNotes);
route.delete("/delete/:id", deleteNotes);

module.exports = route;