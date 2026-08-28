const express = require('express');
const app = express();
const notesRoute = require('./router/notes.route');

app.use(express.json());
app.use("/notes", notesRoute);

module.exports = app;

