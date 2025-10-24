import React, { useState, useEffect } from "react";
import {
  getUserNotifications,
  markNotificationAsRead,
  deleteNotification,
} from "../services/api";
import Navigation from "./Navigation";
import "./Notifications.css";

function Notifications({ user, onLogout }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all"); // 'all' or 'unread'

  useEffect(() => {
    loadNotifications();
  }, [user.id, filter]);

  const loadNotifications = async () => {
    try {
      const response = await getUserNotifications(user.id, filter === "unread");
      setNotifications(response.data);
    } catch (err) {
      setError("Failed to load notifications");
      console.error("Error loading notifications:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      await markNotificationAsRead(notificationId);
      setNotifications(
        notifications.map((n) =>
          n.id === notificationId
            ? { ...n, is_read: true, read_at: new Date() }
            : n
        )
      );
    } catch (err) {
      console.error("Error marking notification as read:", err);
    }
  };

  const handleDelete = async (notificationId) => {
    try {
      await deleteNotification(notificationId);
      setNotifications(notifications.filter((n) => n.id !== notificationId));
    } catch (err) {
      console.error("Error deleting notification:", err);
    }
  };

  const getNotificationIcon = (type) => {
    const icons = {
      payment: "💳",
      system: "⚙️",
      security: "🔒",
      info: "ℹ️",
    };
    return icons[type] || "📬";
  };

  if (loading) {
    return (
      <div>
        <Navigation onLogout={onLogout} />
        <div className="loading">Loading notifications...</div>
      </div>
    );
  }

  return (
    <div>
      <Navigation onLogout={onLogout} />
      <div className="container">
        <div className="page-header">
          <h1>Notifications</h1>
          <p>Stay updated with your account activity</p>
        </div>

        <div className="card filter-bar">
          <button
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === "unread" ? "active" : ""}`}
            onClick={() => setFilter("unread")}
          >
            Unread
          </button>
        </div>

        {error && <div className="error">{error}</div>}

        {notifications.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-icon">🔔</div>
            <h3>No notifications</h3>
            <p>You're all caught up!</p>
          </div>
        ) : (
          <div className="notifications-list">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`notification-card ${
                  !notification.is_read ? "unread" : ""
                }`}
              >
                <div className="notification-icon">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="notification-content">
                  <div className="notification-header">
                    <span className="notification-type">
                      {notification.type.toUpperCase()}
                    </span>
                    {!notification.is_read && (
                      <span className="unread-dot"></span>
                    )}
                  </div>
                  <p className="notification-message">{notification.message}</p>
                  <p className="notification-time">
                    {new Date(notification.created_at).toLocaleString()}
                  </p>
                </div>
                <div className="notification-actions">
                  {!notification.is_read && (
                    <button
                      className="btn-icon"
                      onClick={() => handleMarkAsRead(notification.id)}
                      title="Mark as read"
                    >
                      ✓
                    </button>
                  )}
                  <button
                    className="btn-icon btn-delete"
                    onClick={() => handleDelete(notification.id)}
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
