const express = require('express');
const app = express();
const multerFileUploadRoute = require('./routes/multerFileUpload.route');
const cors = require('cors');

app.use(cors({ origin: process.env.allowed_origin_uri }));
app.use(express.json());
app.use('/multerfileupload', multerFileUploadRoute);

module.exports = app;