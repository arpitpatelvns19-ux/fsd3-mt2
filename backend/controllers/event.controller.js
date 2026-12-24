import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export async function createEvent(req, res) {
  try {
    const { title, description, category, venue, eventDate, maxParticipants } = req.body;
    if (![title, description, category, venue, eventDate, maxParticipants].every(v => v !== undefined && String(v).trim() !== "")) {
      return res.status(400).json({ success: false, message: "All event fields are required." });
    }
    const event = await Event.create({ title, description, category, venue, eventDate, maxParticipants });
    res.status(201).json({ success: true, message: "Event created successfully.", event });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function getEvents(req, res) {
  try {
    const filter = req.query.search
      ? { title: { $regex: req.query.search, $options: "i" } }
      : {};
    const events = await Event.find(filter).sort({ eventDate: 1 });
    res.json({ success: true, events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteEvent(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid event ID." });
    }
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });
    await Registration.deleteMany({ eventId: event._id });
    await event.deleteOne();
    res.json({ success: true, message: "Event and its registrations deleted." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
