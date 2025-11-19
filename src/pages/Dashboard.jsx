// src/pages/Dashboard.jsx
import React from "react";
import { Link } from "react-router-dom";   // ✅ Add this import
import Intro from "../components/Intro";   // ✅ Your Intro component
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">

      {/* Intro component from Home */}
      <Intro />

      {/* Dashboard Title */}
      <h1 className="dashboard-title">Welcome to the Employee Dashboard</h1>

      {/* Quick Stats */}
      <div className="stats-container">
        <div className="stat-card">
          <h2>15</h2>
          <p>Total Employees</p>
        </div>
        <div className="stat-card">
          <h2>3</h2>
          <p>Employees on Leave</p>
        </div>
      </div> {/* ✅ Closed the stats-container div properly */}

      {/* ✅ Quick Links with routing */}
      <div className="links-container">
        <h2>Quick Actions</h2>
        <div className="links-cards">
          <Link to="/add-employee" className="link-btn">➕ Add Employee</Link>
          <Link to="/employees" className="link-btn">👥 View Employees</Link>
          <Link to="/attendance" className="link-btn">🕒 Attendance</Link>
          <Link to="/reports" className="link-btn">📊 Reports</Link>
        </div>
      </div>

      
    </div>
  );
}

export default Dashboard;