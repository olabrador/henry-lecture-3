import React, { useState, useEffect } from "react";
import { getUserTransactions } from "../services/api";
import Navigation from "./Navigation";
import "./Transactions.css";
import { Link } from "react-router-dom";

function Transactions({ user, onLogout }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTransactions();
  }, [user.id]);

  const loadTransactions = async () => {
    try {
      const response = await getUserTransactions(user.id);
      setTransactions(response.data);
    } catch (err) {
      setError("Failed to load transactions");
      console.error("Error loading transactions:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      completed: "badge-success",
      pending: "badge-warning",
      failed: "badge-error",
    };
    return statusColors[status] || "badge-default";
  };

  const getTypeIcon = (type) => {
    const icons = {
      payment: "💳",
      refund: "↩️",
      transfer: "↔️",
      withdrawal: "💸",
    };
    return icons[type] || "📄";
  };

  if (loading) {
    return (
      <div>
        <Navigation onLogout={onLogout} />
        <div className="loading">Loading transactions...</div>
      </div>
    );
  }

  return (
    <div>
      <Navigation onLogout={onLogout} />
      <div className="container">
        <div className="page-header">
          <h1>Transaction History</h1>
          <p>View all your payment transactions</p>
        </div>

        {error && <div className="error">{error}</div>}

        {transactions.length === 0 ? (
          <div className="card empty-state">
            <div className="empty-icon">📭</div>
            <h3>No transactions yet</h3>
            <p>Your transaction history will appear here</p>
          </div>
        ) : (
          <div className="transactions-list">
            {transactions.map((transaction) => (
              <Link
                key={transaction.id}
                to={`/transactions/${transaction.id}`}
                className="transaction-card"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="transaction-icon">
                  {getTypeIcon(transaction.type)}
                </div>
                <div className="transaction-info">
                  <h3>{transaction.type.replace("_", " ").toUpperCase()}</h3>
                  <p className="transaction-date">
                    {new Date(transaction.created_at).toLocaleString()}
                  </p>
                  {transaction.payment_id && (
                    <p className="transaction-id">
                      ID: {transaction.payment_id.substring(0, 8)}...
                    </p>
                  )}
                </div>
                <div className="transaction-amount">
                  <div className="amount">
                    {transaction.amount} {transaction.currency}
                  </div>
                  <span
                    className={`badge ${getStatusBadge(transaction.status)}`}
                  >
                    {transaction.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Transactions;
