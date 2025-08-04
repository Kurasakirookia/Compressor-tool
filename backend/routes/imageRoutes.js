// backend/routes/imageRoutes.js
const express = require("express");
const router = express.Router();
const multer = require("../utils/multerConfig.js");
const { uploadImage, getOptimizedImage } = require("../controllers/imageController");




// POST: Upload
router.post("/upload", multer.single("image"), uploadImage);

// GET: Serve image by dimension
// Example: /image/64ab...c12?width=320&height=240
router.get("/:imageName", getOptimizedImage);

module.exports = router;
