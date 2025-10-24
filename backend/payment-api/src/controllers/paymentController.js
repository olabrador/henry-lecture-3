const paymentService = require("../services/paymentService");

const processPayment = async (req, res) => {
  try {
    const { userId, amount, currency, paymentMethod, description } = req.body;

    if (!userId || !amount || !paymentMethod) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const payment = await paymentService.processPayment({
      userId,
      amount,
      currency: currency || "USD",
      paymentMethod,
      description,
    });

    res.status(201).json(payment);
  } catch (error) {
    console.error("Payment processing error:", error);
    res.status(500).json({ error: "Payment processing failed" });
  }
};

const getPayment = async (req, res) => {
  try {
    const { id } = req.params;
    const payment = await paymentService.getPaymentById(id);

    if (!payment) {
      return res.status(404).json({ error: "Payment not found" });
    }

    res.json(payment);
  } catch (error) {
    console.error("Error fetching payment:", error);
    res.status(500).json({ error: "Failed to fetch payment" });
  }
};

const getUserPayments = async (req, res) => {
  try {
    const { userId } = req.params;
    const payments = await paymentService.getUserPayments(userId);
    res.json(payments);
  } catch (error) {
    console.error("Error fetching user payments:", error);
    res.status(500).json({ error: "Failed to fetch payments" });
  }
};

module.exports = {
  processPayment,
  getPayment,
  getUserPayments,
};
