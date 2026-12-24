import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import eventRoutes from "./routes/event.routes.js";
import registrationRoutes from "./routes/registration.routes.js";
import Event from "./models/Event.js";
import Registration from "./models/Registration.js";

dotenv.config();
const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  methods: ["GET", "POST", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ success: true, message: "Campus Event API is running." }));
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);
app.get("/api/dashboard", async (_req, res, next) => {
  try {
    const [totalEvents, totalRegistrations] = await Promise.all([
      Event.countDocuments(), Registration.countDocuments()
    ]);
    res.json({ success: true, totalEvents, totalRegistrations });
  } catch (error) { next(error); }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error." });
});

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`)))
  .catch(error => {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  });
