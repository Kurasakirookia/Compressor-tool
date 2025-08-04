// backend/index.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const imageRoutes = require("./routes/imageRoutes");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const cors = require("cors");
app.use(cors({ origin: "http://localhost:3000" }))
// Middleware
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/images", imageRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err));
