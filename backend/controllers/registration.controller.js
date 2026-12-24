import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export async function createRegistration(req, res) {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;
    if (![studentName, rollNumber, email, department, eventId].every(v => v !== undefined && String(v).trim() !== "")) {
      return res.status(400).json({ success: false, message: "All registration fields are required." });
    }
    if (!mongoose.isValidObjectId(eventId)) {
      return res.status(400).json({ success: false, message: "Please select a valid event." });
    }
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: "Selected event does not exist." });

    const duplicate = await Registration.findOne({
      rollNumber: rollNumber.trim().toUpperCase(), eventId
    });
    if (duplicate) {
      return res.status(409).json({ success: false, message: "This student is already registered for this event." });
    }

    const count = await Registration.countDocuments({ eventId });
    if (count >= event.maxParticipants) {
      return res.status(409).json({ success: false, message: "This event has reached its participant limit." });
    }

    const registration = await Registration.create({
      studentName, rollNumber, email, department, eventId
    });
    const populated = await registration.populate("eventId", "title category eventDate venue");
    res.status(201).json({ success: true, message: "Registration completed.", registration: populated });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "This student is already registered for this event." });
    }
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function getRegistrations(req, res) {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category eventDate venue")
      .sort({ createdAt: -1 });
    res.json({ success: true, registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
