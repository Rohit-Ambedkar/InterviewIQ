
const dns = require('dns');
dns.setServers(["8.8.8.8","8.8.4.4"])
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db.js")
const authRoutes = require("./routes/authRoutes.js");
const userRoutes = require("./routes/userRoutes.js");

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);

// Health Check API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to InterviewiQ API 🚀",
    status: "Server is running",
  });
});

// Test API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "InterviewiQ Backend is healthy",
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`InterviewiQ Server running on port ${PORT}`);
  await connectDB();
});