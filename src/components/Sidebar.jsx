import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Dashboard</h2>
      <ul className="sidebar-menu">
        <li><Link to="/">🏠 Home</Link></li>
        <li><Link to="/employees">👥 Employees</Link></li>
        <li><Link to="/shifts">📅 Shifts</Link></li>
        <li><Link to="/reports">📊 Reports</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;