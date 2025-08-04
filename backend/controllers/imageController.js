// backend/controllers/imageController.js
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const Image = require("../models/Image");
const imageCache = require("../utils/cache");

const resolutions = [320, 640, 1280, 1920];

// At top of controller or init file

const uploadsDir = path.resolve("uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}


exports.uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).send("No file uploaded");

  const file = req.file;
    // const originalPath = `uploads/${file.filename}`; 
  const originalPath = path.resolve("uploads", file.filename);
  const fileExt = path.extname(file.originalname);
  const fileBaseName = path.basename(file.filename, fileExt);

  const variantPaths = {};

  for (const width of resolutions) {
    const variantName = `${fileBaseName}_${width}.webp`;
      // const variantPath = `uploads/${variantName}`;
    const variantPath = path.resolve("uploads", variantName);
    await sharp(file.path)
      .resize({ width })
      .webp({ quality: width <= 640 ? 50 : 80 }) // compress more for smaller sizes
      .toFile(variantPath);
    variantPaths[width] = variantPath;
  }

  const newImage = new Image({
    name: file.originalname,
    originalPath,
    variants: variantPaths,
    mimeType: file.mimetype
  });

  await newImage.save();
  // res.status(201).json({ message: "Image uploaded and processed", imageId: newImage._id });
  
  res.status(201).json({
    message: "Image uploaded successfully",
    imageId: newImage._id,
    filename: fileBaseName + ".webp", // send just base filename if you want
  });
};



exports.getOptimizedImage = async (req, res) => {
  const { imageName } = req.params;
  const { width } = req.query;

  const widthNum = parseInt(width);
  if (isNaN(widthNum)) {
    return res.status(400).json({ error: "Invalid width parameter" });
  }

  const baseName = path.parse(imageName).name; // original
  const ext = path.extname(imageName); // .webp
  const uploadDir = path.resolve("uploads");

  const variants = [320, 640, 1080, 1920];

  // Find the smallest variant >= requested width
  const bestMatch = variants.find(v => v >= widthNum) || variants[variants.length - 1];

  const variantFile = `${baseName}_${bestMatch}${ext}`;
  const variantPath = path.join(uploadDir, variantFile);

  // Check if optimized image exists
  if (fs.existsSync(variantPath)) {
    return res.sendFile(variantPath);
  }

  // Fallback to original
  const originalPath = path.join(uploadDir, imageName);
  if (fs.existsSync(originalPath)) {
    return res.sendFile(originalPath);
  }

  return res.status(404).json({ error: "Image not found" });
};
