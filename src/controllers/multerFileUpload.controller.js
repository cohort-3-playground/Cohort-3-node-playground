const multerFileUpload = (req, res) => {
    console.log(req.file);
    res.status(200).json({
        success: true,
        message: "Upload successful",
        path: req.file.path
    });
}

module.exports = multerFileUpload;