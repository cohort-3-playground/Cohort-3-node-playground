const express = require('express');
const app = express();
const notesRoute = require('./routes/notes.route');
const cors = require('cors');

app.use(cors({ origin: process.env.allowed_origin_uri }))
app.use(express.json());
app.use('/notes', notesRoute);

module.exports = app;