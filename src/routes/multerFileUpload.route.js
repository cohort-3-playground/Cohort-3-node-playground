const express = require('express');
const router = express.Router();
const multerFileUpload = require('../controllers/multerFileUpload.controller');
const upload = require('../config/multer');

router.post('/upload', upload.single('image'), multerFileUpload)

module.exports = router;