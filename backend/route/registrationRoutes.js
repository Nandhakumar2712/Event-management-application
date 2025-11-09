import express from "express";
import Registration from "models\Registration.js";
import { protect } from "../midware/auth.js";

const router = express.Router();

// Register for event
router.post("/:eventId", protect, async (req, res) => {
  const { eventId } = req.params;
  const exists = await Registration.findOne({ user: req.user.id, event: eventId });
  if (exists) return res.status(400).json({ message: "Already registered" });

  const registration = await Registration.create({
    user: req.user.id,
    event: eventId,
  });

  res.status(201).json({ message: "Registered successfully", registration });
});

// View user’s registered events
router.get("/", protect, async (req, res) => {
  const regs = await Registration.find({ user: req.user.id }).populate("event");
  res.json(regs);
});

// Cancel registration
router.delete("/:eventId", protect, async (req, res) => {
  await Registration.findOneAndDelete({ user: req.user.id, event: req.params.eventId });
  res.json({ message: "Cancelled successfully" });
});

export default router;
