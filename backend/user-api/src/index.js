require("dotenv").config();
const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: "user-api" });
});

// Routes
app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  console.log(`User API running on port ${PORT}`);
});

module.exports = app;
