const notificationService = require("../services/notificationService");

const createNotification = async (req, res) => {
  try {
    const { userId, type, message, metadata } = req.body;

    if (!userId || !type || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const notification = await notificationService.createNotification({
      userId,
      type,
      message,
      metadata,
    });

    res.status(201).json(notification);
  } catch (error) {
    console.error("Notification creation error:", error);
    res.status(500).json({ error: "Failed to create notification" });
  }
};

const getUserNotifications = async (req, res) => {
  try {
    const { userId } = req.params;
    const { unreadOnly } = req.query;

    const notifications = await notificationService.getUserNotifications(
      userId,
      unreadOnly === "true"
    );

    res.json(notifications);
  } catch (error) {
    console.error("Error fetching notifications:", error);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
};

const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await notificationService.markAsRead(id);

    if (!notification) {
      return res.status(404).json({ error: "Notification not found" });
    }

    res.json(notification);
  } catch (error) {
    console.error("Error updating notification:", error);
    res.status(500).json({ error: "Failed to update notification" });
  }
};

const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;
    await notificationService.deleteNotification(id);
    res.json({ message: "Notification deleted successfully" });
  } catch (error) {
    console.error("Error deleting notification:", error);
    res.status(500).json({ error: "Failed to delete notification" });
  }
};

module.exports = {
  createNotification,
  getUserNotifications,
  markAsRead,
  deleteNotification,
};
