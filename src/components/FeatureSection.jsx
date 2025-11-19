import React from "react";
import "./FeatureSection.css";
import { FaUserPlus, FaUsers, FaCalendarCheck } from "react-icons/fa";
import { Link } from "react-router-dom";

function FeatureSection() {
  const features = [
    {
      icon: <FaUserPlus />,
      title: "Add Employees",
      desc: "Easily add new employees to the system with just a few clicks.",
      link: "/employees" // example → can redirect to employee add form page later
    },
    {
      icon: <FaUsers />,
      title: "View Employees",
      desc: "Quickly access the complete list of employees and their details.",
      link: "/employees" // ✅ navigate to EmployeeList page
    },
    {
      icon: <FaCalendarCheck />,
      title: "Assign Shifts",
      desc: "Manage and assign employee shifts efficiently without confusion.",
      link: "/shift-management" // ✅ navigate to shift page
    }
  ];

  return (
    <section className="features">
      <div className="features-container">
        <h2>Our Key Features</h2>
        <div className="features-grid">
          {features.map((f, index) => (
            <Link to={f.link} key={index} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;