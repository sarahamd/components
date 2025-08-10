import express from "express";
import Notification from "../models/Notification.js";

export default function notificationRoutes(io) {
  const router = express.Router();

  // Create a notification
  router.post("/", async (req, res) => {
    try {
      const { userId, message, link } = req.body;

      if (!userId || !message) {
        return res.status(400).json({ error: "userId and message are required" });
      }

      // Save to MongoDB
      const notification = await Notification.create({ userId, message, link });

      // Emit to that user's room
      io.to(userId).emit("receiveNotification", notification);

      res.status(201).json(notification);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Server error" });
    }
  });

  // Get all notifications by userId
  router.get("/:userId", async (req, res) => {
    try {
      const notifications = await Notification.find({ userId: req.params.userId })
        .sort({ createdAt: -1 });
      res.json(notifications);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Server error" });
    }
  });

  return router;
}
