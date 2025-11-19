import React from "react";
import "./HeroSection.css";
import { FaCalendarAlt, FaUserCheck, FaDatabase, FaClipboardList } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="modules-section">
      <h2 className="modules-title"> Welcome Admin! </h2>
      <div className="modules-container">

        {/* Add Employee card */}
        <div
          className="module-card"
          onClick={() => navigate("/add-employee")}
          style={{ cursor: "pointer" }}
        >
          <FaCalendarAlt className="module-icon" />
          <h3>Add Employee</h3>
          <p>Easily add new employees to the system with their personal and job details.</p>
        </div>

        {/* Leave Management */}
        <div className="module-card"
         onClick={() => navigate("/leave-management")}
          style={{ cursor: "pointer" }}>
          <FaUserCheck className="module-icon" />
          <h3>Manage Employee Leave</h3>
          <p>Track employee leave requests and approvals seamlessly.</p>
        </div>

        {/* Employee Database */}
        <div className="module-card"
        onClick={() => navigate("/Employee-database")}
          style={{ cursor: "pointer" }}>
          <FaDatabase className="module-icon" />
          <h3>Employee Database</h3>
          <p>Maintain complete employee records in one place.</p>
        </div>

        {/* Attendance Tracking */}
        <div className="module-card"
           onClick={() => navigate("/attendance")}
          style={{ cursor: "pointer" }}>
          <FaClipboardList className="module-icon" />
          <h3>Attendance Tracking</h3>
          <p>Monitor and record daily attendance accurately.</p>
        </div>

      </div>
    </section>
  );
}

export default HeroSection;