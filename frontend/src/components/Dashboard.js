import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getUser,
  getUserPayments,
  getUserTransactions,
  getUserNotifications,
} from "../services/api";
import Navigation from "./Navigation";
import "./Dashboard.css";

function Dashboard({ user, onLogout }) {
  const [userData, setUserData] = useState(null);
  const [stats, setStats] = useState({
    totalPayments: 0,
    totalAmount: 0,
    recentTransactions: 0,
    unreadNotifications: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [user.id]);

  const loadDashboardData = async () => {
    try {
      const [userRes, paymentsRes, transactionsRes, notificationsRes] =
        await Promise.all([
          getUser(user.id),
          getUserPayments(user.id),
          getUserTransactions(user.id),
          getUserNotifications(user.id, true),
        ]);

      setUserData(userRes.data);

      const payments = paymentsRes.data;
      const totalAmount = payments.reduce(
        (sum, p) => sum + parseFloat(p.amount),
        0
      );

      setStats({
        totalPayments: payments.length,
        totalAmount: totalAmount.toFixed(2),
        recentTransactions: transactionsRes.data.length,
        unreadNotifications: notificationsRes.data.length,
      });
    } catch (error) {
      console.error("Error loading dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div>
      <Navigation onLogout={onLogout} />
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome, {userData?.first_name || user.firstName || "User"}!</h1>
          <p>Manage your payments and transactions</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">💳</div>
            <div className="stat-content">
              <h3>{stats.totalPayments}</h3>
              <p>Total Payments</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>${stats.totalAmount}</h3>
              <p>Total Amount</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>{stats.recentTransactions}</h3>
              <p>Transactions</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🔔</div>
            <div className="stat-content">
              <h3>{stats.unreadNotifications}</h3>
              <p>Notifications</p>
            </div>
          </div>
        </div>

        <div className="action-cards">
          <Link to="/payment" className="action-card">
            <div className="action-icon">💸</div>
            <h3>Make a Payment</h3>
            <p>Process a new payment transaction</p>
          </Link>

          <Link to="/transactions" className="action-card">
            <div className="action-icon">📋</div>
            <h3>View Transactions</h3>
            <p>See your transaction history</p>
          </Link>

          <Link to="/notifications" className="action-card">
            <div className="action-icon">📬</div>
            <h3>Notifications</h3>
            <p>Check your notifications</p>
          </Link>
        </div>

        {userData && (
          <div className="card">
            <h2>Account Information</h2>
            <div className="account-info">
              <div className="info-item">
                <span className="label">Email:</span>
                <span className="value">{userData.email}</span>
              </div>
              <div className="info-item">
                <span className="label">Balance:</span>
                <span className="value">${userData.balance || "0.00"}</span>
              </div>
              <div className="info-item">
                <span className="label">Member since:</span>
                <span className="value">
                  {new Date(userData.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
