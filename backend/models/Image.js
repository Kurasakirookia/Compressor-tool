// backend/models/Image.js
const mongoose = require("mongoose");

const ImageSchema = new mongoose.Schema({
  name: String,
  originalPath: String,
  variants: {
    "320": String,
    "640": String,
    "1280": String,
    "1920": String
  },
  mimeType: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Image", ImageSchema);
