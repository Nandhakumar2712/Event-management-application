import authRoutes from "./route/authRoutes.js";
import adminRoutes from "./route/adminRoutes.js";
import eventRoutes from "./route/eventRoutes.js";
//import registrationRoutes from "./route/registrationRoutes.js"
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
//import dotenv from ".gitignore/.env"

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);
//app.use("/api/registrations", registrationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/events", eventRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});



mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ Mongo Error:", err));

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});


