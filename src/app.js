// App.js defines APIs

const express = require("express");
const Note = require("./models/note.model");

const app = express();

app.use(express.json());

app.get("/notes", async (req, res) => {
    try {
        const notes = await Note.find();

        res.status(200).json({
            success: true,
            data: notes,
            message: "Notes fetched successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Failed to fetch notes"
        });
    }
});


app.post("/notes", async (req, res) => {
    try {
        const { title, content } = req.body;

        const note = await Note.create({
            title,
            content
        });

        res.status(201).json({
            success: true,
            data: note,
            message: "Note created successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Failed to create note"
        });
    }
});


// app.put("/product/:id", (req, res) => {
//     const { params, body } = req;
//     const { id } = params;

//     const updatedProducts = products.map((product) => product.id === id ? { id, ...body } : product);
//     products = updatedProducts

//     res.send(updatedProducts);
// })

// app.delete("/product/:id", (req, res) => {
//     const { id } = req.params;

//     const updatedProducts = products.filter((product) => product.id !== id);
//     products = updatedProducts;

//     res.send(updatedProducts);
// })

module.exports = app;