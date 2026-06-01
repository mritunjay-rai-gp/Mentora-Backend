const express = require("express");
const upload = require("../middlewares/multer");
const {uploadResume,uploadImage} = require("../controllers/uploadController");
const router = express.Router();
router.post("/upload/resume",upload.single("file"),uploadResume);
router.post("/upload/image",upload.single("file"),uploadImage);
module.exports = router;