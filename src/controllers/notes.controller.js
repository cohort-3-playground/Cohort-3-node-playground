const NotesModel = require("../models/notes.model");

const getNotes = async (req, res) => {
    try {
        const notes = await NotesModel.find();
        res.status(200).json({
            success: true,
            data: notes,
            message: "Notes fetched successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error,
            message: "Internal server error"
        })
    }
}

const createNotes = async (req, res) => {
    try {
        const { body } = req;
        const createdNote = await NotesModel.create(body);
        res.status(200).json({
            success: true,
            data: createdNote,
            message: "Notes created successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error,
            message: "Internal server error"
        })
    }
}

const updateNotes = async (req, res) => {
    try {
        const { params, body } = req;
        const { id } = params;
        const updatedNote = await NotesModel.findByIdAndUpdate(id, body, { new: true });
        res.status(200).json({
            success: true,
            data: updatedNote,
            message: "Notes updated successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error,
            message: "Internal server error"
        })
    }
}

const deleteNotes = async (req, res) => {
    try {
        const { params } = req;
        const deletedNote = await NotesModel.findByIdAndDelete(params.id);
        res.status(200).json({
            success: true,
            data: deletedNote,
            message: "Notes deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error,
            message: "Internal server error"
        })
    }
}

module.exports = { getNotes, createNotes, updateNotes, deleteNotes }