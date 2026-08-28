const express = require('express');
const app = express();
const notesRoute = require('./router/notes.routes');

app.use(express.json());
app.use("/notes", notesRoute);

module.exports = app;

