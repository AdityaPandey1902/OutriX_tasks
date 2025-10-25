import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/students", studentRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.log("❌ DB Connection Error:", err));

app.listen(5000, () => console.log("🚀 Backend running on port 5000"));
