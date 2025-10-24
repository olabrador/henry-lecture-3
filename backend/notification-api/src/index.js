require("dotenv").config();
const express = require("express");
const cors = require("cors");
const notificationRoutes = require("./routes/notificationRoutes");

const app = express();
const PORT = process.env.PORT || 3004;

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: "notification-api" });
});

// Routes
app.use("/api/notifications", notificationRoutes);

app.listen(PORT, () => {
  console.log(`Notification API running on port ${PORT}`);
});

module.exports = app;
