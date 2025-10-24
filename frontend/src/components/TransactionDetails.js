import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getTransaction } from "../services/api";
import Navigation from "./Navigation";

function TransactionDetails({ user, onLogout }) {
  const { id } = useParams();
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getTransaction(id);
        setTransaction(res.data);
      } catch (err) {
        console.error("Failed to load transaction:", err);
        setError("Failed to load transaction details");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const formatDateTime = (ts) =>
    ts ? new Date(ts).toLocaleString() : "-";

  if (loading) {
    return (
      <div>
        <Navigation onLogout={onLogout} />
        <div className="loading">Loading transaction...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Navigation onLogout={onLogout} />
        <div className="error">{error}</div>
        <div className="container" style={{ marginTop: 16 }}>
          <Link to="/transactions">← Back to Transactions</Link>
        </div>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div>
        <Navigation onLogout={onLogout} />
        <div className="container" style={{ marginTop: 16 }}>
          <div className="card empty-state">
            <div className="empty-icon">🤷</div>
            <h3>Transaction not found</h3>
            <p>Please return to the transactions list.</p>
            <Link to="/transactions">← Back to Transactions</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navigation onLogout={onLogout} />
      <div className="container">
        <div className="page-header">
          <h1>Transaction Details</h1>
          <p>View specific transaction information</p>
        </div>

        <div className="card">
          <div className="card-section">
            <strong>Transaction ID:</strong> {transaction.id}
          </div>
          {transaction.payment_id && (
            <div className="card-section">
              <strong>Payment ID:</strong> {transaction.payment_id}
            </div>
          )}
          <div className="card-section">
            <strong>User ID:</strong> {transaction.user_id}
          </div>
          <div className="card-section">
            <strong>Type:</strong> {transaction.type}
          </div>
          <div className="card-section">
            <strong>Status:</strong> {transaction.status}
          </div>
          <div className="card-section">
            <strong>Amount:</strong> {transaction.amount} {transaction.currency}
          </div>
          <div className="card-section">
            <strong>Created:</strong> {formatDateTime(transaction.created_at)}
          </div>
          {transaction.updated_at && (
            <div className="card-section">
              <strong>Updated:</strong> {formatDateTime(transaction.updated_at)}
            </div>
          )}
        </div>

        <div style={{ marginTop: 16 }}>
          <Link to="/transactions">← Back to Transactions</Link>
        </div>
      </div>
    </div>
  );
}

export default TransactionDetails;


