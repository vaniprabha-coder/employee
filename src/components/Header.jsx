import React from 'react';
import './Header.css';
import { FaHome, FaUsers, FaCalendarAlt, FaChartBar } from 'react-icons/fa';
import logo from '../assets/logo.jpeg';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        {/* Logo Section */}
        <div className="logo-section">
          <img src={logo} alt="Logo" className="logo" />
          <span className="logo-text">Employee Management</span>
        </div>

        {/* Navigation */}
        <nav className="nav-links">
          <Link to="/"><FaHome className="icon" /> Home</Link>
          <Link to="/employees"><FaUsers className="icon" /> Employees</Link>
          <Link to="/shift-management"><FaCalendarAlt className="hover:text-blue-500" /> Shifts</Link>
          <Link to="/reports"><FaChartBar className="icon" /> Reports</Link>
          
        </nav>

      </div>
    </header>
  );
}

export default Header;