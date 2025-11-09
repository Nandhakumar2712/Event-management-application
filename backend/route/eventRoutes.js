import express from "express";
import Event from "../models/Event.js";
const router = express.Router();

// Get all events
router.get("/", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new event (admin only, or anyone for now)
router.post("/", async (req, res) => {
  try {
    const { title, description, date, location } = req.body;
    const event = new Event({ title, description, date, location });
    await event.save();
    res.status(201).json({ message: "Event created", event });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
