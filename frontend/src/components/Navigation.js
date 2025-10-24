import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navigation.css";

function Navigation({ onLogout }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/dashboard" className="nav-logo">
          💳 Payment Platform
        </Link>

        <div className="nav-links">
          <Link
            to="/dashboard"
            className={`nav-link ${isActive("/dashboard") ? "active" : ""}`}
          >
            Dashboard
          </Link>
          <Link
            to="/payment"
            className={`nav-link ${isActive("/payment") ? "active" : ""}`}
          >
            Make Payment
          </Link>
          <Link
            to="/transactions"
            className={`nav-link ${isActive("/transactions") ? "active" : ""}`}
          >
            Transactions
          </Link>
          <Link
            to="/notifications"
            className={`nav-link ${isActive("/notifications") ? "active" : ""}`}
          >
            Notifications
          </Link>
          <button onClick={onLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
