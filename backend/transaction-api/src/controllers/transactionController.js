const transactionService = require("../services/transactionService");

const createTransaction = async (req, res) => {
  try {
    const { paymentId, userId, amount, currency, type, status } = req.body;

    if (!userId || !amount || !type) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const transaction = await transactionService.createTransaction({
      paymentId,
      userId,
      amount,
      currency: currency || "USD",
      type,
      status: status || "pending",
    });

    res.status(201).json(transaction);
  } catch (error) {
    console.error("Transaction creation error:", error);
    res.status(500).json({ error: "Failed to create transaction" });
  }
};

const getTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const transaction = await transactionService.getTransactionById(id);

    if (!transaction) {
      return res.status(404).json({ error: "Transaction not found" });
    }

    res.json(transaction);
  } catch (error) {
    console.error("Error fetching transaction:", error);
    res.status(500).json({ error: "Failed to fetch transaction" });
  }
};

const getAllTransactions = async (req, res) => {
  try {
    const { limit = 50, offset = 0 } = req.query;
    const transactions = await transactionService.getAllTransactions(
      limit,
      offset
    );
    res.json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
};

const getUserTransactions = async (req, res) => {
  try {
    const { userId } = req.params;
    const transactions = await transactionService.getUserTransactions(userId);
    res.json(transactions);
  } catch (error) {
    console.error("Error fetching user transactions:", error);
    res.status(500).json({ error: "Failed to fetch user transactions" });
  }
};

module.exports = {
  createTransaction,
  getTransaction,
  getAllTransactions,
  getUserTransactions,
};
