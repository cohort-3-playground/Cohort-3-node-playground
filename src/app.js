// App.js defines APIs

const express = require("express");
const NotesModel = require("./models/notes.model");

const app = express();

app.use(express.json());

app.get("/notes", async (req, res) => {
    try {
        const notes = await NotesModel.find();

        res.status(200).json({
            success: true,
            data: notes,
            message: "Notes fetched successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error,
            message: "Internal server error"
        });
    }
});


app.post("/notes", async (req, res) => {
    try {
        const note = await NotesModel.create(req.body);

        res.status(201).json({
            success: true,
            data: note,
            message: "Note created successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error,
            message: "Internal server error"
        });
    }
});


app.put("/notes/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const updatedNote = await NotesModel.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            success: true,
            data: updatedNote,
            message: "Note updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error,
            message: "Internal server error"
        });
    }
});

app.delete("/notes/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const deletedNote = await NotesModel.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            data: deletedNote,
            message: "Note deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error,
            message: "Internal server error"
        });
    }
});

module.exports = app;