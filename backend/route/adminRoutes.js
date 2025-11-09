import express from "express";
import { adminOnly, protect } from "../middleware/auth.js";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

const router = express.Router();

// Admin can view all events & registrations
router.get("/events", protect, adminOnly, async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

router.get("/registrations", protect, adminOnly, async (req, res) => {
  const regs = await Registration.find().populate("user event");
  res.json(regs);
});

export default router;

