require("dotenv").config();
const express = require("express");
const cors = require("cors");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: "transaction-api" });
});

// Routes
app.use("/api/transactions", transactionRoutes);

app.listen(PORT, () => {
  console.log(`Transaction API running on port ${PORT}`);
});

module.exports = app;
