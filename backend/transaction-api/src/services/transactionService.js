const db = require("../config/database");
const { v4: uuidv4 } = require("uuid");

const createTransaction = async (transactionData) => {
  const transactionId = uuidv4();

  const query = `
    INSERT INTO transactions (id, payment_id, user_id, amount, currency, type, status, created_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
    RETURNING *
  `;

  const values = [
    transactionId,
    transactionData.paymentId || null,
    transactionData.userId,
    transactionData.amount,
    transactionData.currency,
    transactionData.type,
    transactionData.status,
  ];

  const result = await db.query(query, values);
  return result.rows[0];
};

const getTransactionById = async (transactionId) => {
  const query = "SELECT * FROM transactions WHERE id = $1";
  const result = await db.query(query, [transactionId]);
  return result.rows[0];
};

const getAllTransactions = async (limit = 50, offset = 0) => {
  const query = `
    SELECT t.*, u.email, u.first_name, u.last_name 
    FROM transactions t
    LEFT JOIN users u ON t.user_id = u.id
    ORDER BY t.created_at DESC
    LIMIT $1 OFFSET $2
  `;
  const result = await db.query(query, [limit, offset]);
  return result.rows;
};

const getUserTransactions = async (userId) => {
  const query =
    "SELECT * FROM transactions WHERE user_id = $1 ORDER BY created_at DESC";
  const result = await db.query(query, [userId]);
  return result.rows;
};

module.exports = {
  createTransaction,
  getTransactionById,
  getAllTransactions,
  getUserTransactions,
};
