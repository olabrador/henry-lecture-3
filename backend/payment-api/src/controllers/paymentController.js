const paymentService = require("../services/paymentService");
const { get: idemGet, set: idemSet, stableStringify } = require("../utils/idempotencyStore");

const processPayment = async (req, res) => {
  try {
    const idemKey = req.header("Idempotency-Key");
    if (!idemKey) {
      return res.status(400).json({ error: "Idempotency-Key header is required" });
    }

    const { userId, amount, currency, paymentMethod, description } = req.body;

    if (!userId || !amount || !paymentMethod) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const payloadFingerprint = stableStringify({ userId, amount, currency: currency || "USD", paymentMethod, description: description || "" });
    const existing = idemGet(idemKey);
    if (existing) {
      if (existing.fingerprint !== payloadFingerprint) {
        return res.status(409).json({ error: "Idempotency conflict: payload mismatch for key" });
      }
      // Return cached response status and body; do not re-trigger side effects
      return res.status(existing.status).json(existing.body);
    }

    const payment = await paymentService.processPayment({
      userId,
      amount,
      currency: currency || "USD",
      paymentMethod,
      description,
    });

    // Cache successful response (treat both completed/failed statuses as success responses for idempotency)
    idemSet(idemKey, { status: 201, body: payment, fingerprint: payloadFingerprint });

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
