const db = require("../config/database");
const { v4: uuidv4 } = require("uuid");

const createNotification = async (notificationData) => {
  const notificationId = uuidv4();

  const query = `
    INSERT INTO notifications (id, user_id, type, message, metadata, is_read, created_at)
    VALUES ($1, $2, $3, $4, $5, false, NOW())
    RETURNING *
  `;

  const values = [
    notificationId,
    notificationData.userId,
    notificationData.type,
    notificationData.message,
    JSON.stringify(notificationData.metadata || {}),
  ];

  const result = await db.query(query, values);
  return result.rows[0];
};

const getUserNotifications = async (userId, unreadOnly = false) => {
  let query = "SELECT * FROM notifications WHERE user_id = $1";

  if (unreadOnly) {
    query += " AND is_read = false";
  }

  query += " ORDER BY created_at DESC";

  const result = await db.query(query, [userId]);
  return result.rows;
};

const markAsRead = async (notificationId) => {
  const query = `
    UPDATE notifications 
    SET is_read = true, read_at = NOW()
    WHERE id = $1
    RETURNING *
  `;

  const result = await db.query(query, [notificationId]);
  return result.rows[0];
};

const deleteNotification = async (notificationId) => {
  const query = "DELETE FROM notifications WHERE id = $1";
  await db.query(query, [notificationId]);
};

module.exports = {
  createNotification,
  getUserNotifications,
  markAsRead,
  deleteNotification,
};
