import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { processPayment } from "../services/api";
import Navigation from "./Navigation";
import "./PaymentForm.css";

function PaymentForm({ user, onLogout }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    amount: "",
    currency: "USD",
    paymentMethod: "credit_card",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await processPayment({
        userId: user.id,
        ...formData,
        amount: parseFloat(formData.amount),
      });

      setSuccess(
        `Payment ${response.data.status}! Transaction ID: ${response.data.id}`
      );

      // Reset form
      setFormData({
        amount: "",
        currency: "USD",
        paymentMethod: "credit_card",
        description: "",
      });

      // Redirect to transactions after 2 seconds
      setTimeout(() => {
        navigate("/transactions");
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Payment processing failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navigation onLogout={onLogout} />
      <div className="container">
        <div className="payment-container">
          <div className="card">
            <h1>Process Payment</h1>
            <p className="subtitle">Enter payment details below</p>

            {error && <div className="error">{error}</div>}
            {success && <div className="success">{success}</div>}

            <form onSubmit={handleSubmit} className="payment-form">
              <div className="form-group">
                <label>Amount *</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                  min="0.01"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>

              <div className="form-group">
                <label>Currency</label>
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                >
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="JPY">JPY - Japanese Yen</option>
                </select>
              </div>

              <div className="form-group">
                <label>Payment Method *</label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  required
                >
                  <option value="credit_card">Credit Card</option>
                  <option value="debit_card">Debit Card</option>
                  <option value="paypal">PayPal</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="crypto">Cryptocurrency</option>
                </select>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Optional description for this payment"
                />
              </div>

              <div className="payment-summary">
                <h3>Payment Summary</h3>
                <div className="summary-row">
                  <span>Amount:</span>
                  <span className="amount">
                    {formData.amount
                      ? `${formData.amount} ${formData.currency}`
                      : "0.00"}
                  </span>
                </div>
                <div className="summary-row">
                  <span>Method:</span>
                  <span>
                    {formData.paymentMethod.replace("_", " ").toUpperCase()}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={loading || !formData.amount}
              >
                {loading ? "Processing..." : "Process Payment"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentForm;
