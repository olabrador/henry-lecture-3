require("dotenv").config();
const express = require("express");
const cors = require("cors");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: "payment-api" });
});

// Routes
app.use("/api/payments", paymentRoutes);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Payment API running on port ${PORT}`);
  });
}

module.exports = app;
