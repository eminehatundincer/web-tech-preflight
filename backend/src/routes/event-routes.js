import { Router } from "express";
import { createEvent, deleteEvent, getEventById, getEvents,
  getUpcomingEvents, updateEvent,
} from "../controllers/event-controller.js";
import { auth } from "../middleware/auth.js";

// app.js'te "/events" önek verildi; buradaki yollar onun devamı
const router = Router();
router.get("/", getEvents);
router.get("/upcoming", getUpcomingEvents); // önce
router.get("/:id", getEventById);
router.post("/", auth, createEvent); // yazma: token gerekir
router.patch("/:id", auth, updateEvent);
router.delete("/:id", auth, deleteEvent);

export default router;
