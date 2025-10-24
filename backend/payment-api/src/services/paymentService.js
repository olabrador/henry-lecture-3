const db = require("../config/database");
const axios = require("axios");
const { v4: uuidv4 } = require("uuid");

const processPayment = async (paymentData) => {
  const paymentId = uuidv4();
  const status = Math.random() > 0.1 ? "completed" : "failed"; // 90% success rate

  const query = `
    INSERT INTO payments (id, user_id, amount, currency, payment_method, status, description, created_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
    RETURNING *
  `;

  const values = [
    paymentId,
    paymentData.userId,
    paymentData.amount,
    paymentData.currency,
    paymentData.paymentMethod,
    status,
    paymentData.description || "",
  ];

  const result = await db.query(query, values);
  const payment = result.rows[0];

  // Create transaction record
  try {
    await axios.post(`${process.env.TRANSACTION_API_URL}/api/transactions`, {
      paymentId: payment.id,
      userId: payment.user_id,
      amount: payment.amount,
      currency: payment.currency,
      type: "payment",
      status: payment.status,
    });
  } catch (error) {
    console.error("Failed to create transaction:", error.message);
  }

  // Send notification
  try {
    await axios.post(`${process.env.NOTIFICATION_API_URL}/api/notifications`, {
      userId: payment.user_id,
      type: "payment",
      message: `Payment of ${payment.amount} ${payment.currency} ${status}`,
      metadata: { paymentId: payment.id },
    });
  } catch (error) {
    console.error("Failed to send notification:", error.message);
  }

  return payment;
};

const getPaymentById = async (paymentId) => {
  const query = "SELECT * FROM payments WHERE id = $1";
  const result = await db.query(query, [paymentId]);
  return result.rows[0];
};

const getUserPayments = async (userId) => {
  const query =
    "SELECT * FROM payments WHERE user_id = $1 ORDER BY created_at DESC";
  const result = await db.query(query, [userId]);
  return result.rows;
};

module.exports = {
  processPayment,
  getPaymentById,
  getUserPayments,
};
