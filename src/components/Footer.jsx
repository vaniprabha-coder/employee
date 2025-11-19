import React from "react";
import "./Footer.css";
import{Link} from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Left Section */}
        <div className="footer-section">
          <h3>Employee Shift Manager</h3>
          <p>
            A smart solution to schedule, track, and manage employee shifts
            efficiently with ease.
          </p>
        </div>

        {/* Middle Section */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="/employees">Employees</a></li>
            <li><a href="/shifts">Shifts</a></li>
            <li><a href="/reports">Reports</a></li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: support@shiftmgr.com</p>
          <p>Phone: +91 98765 23170</p>
          <p>Location: Tirunelveli, India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Employee Shift Manager. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;