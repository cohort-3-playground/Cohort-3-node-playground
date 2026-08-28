const express = require("express");
const router = express.Router();
const { getNotes, createNotes, updateNotes, deleteNotes } = require("../controllers/notes.controller");

// GET
router.get("/all", getNotes)

// POST
router.post("/create", createNotes)

// PUT 
router.put("/update/:id", updateNotes)

// DELETE
router.delete("/delete/:id", deleteNotes)

module.exports = router;

