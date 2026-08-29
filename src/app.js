const express = require('express');
const app = express();
const notesRoute = require('./routes/notes.route');

app.use(express.json());
app.use('/notes', notesRoute);

module.exports = app;