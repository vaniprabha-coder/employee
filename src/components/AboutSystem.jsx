import React from 'react';
import './AboutSystem.css';

function AboutSystem() {
  return (
    <section className="about-section">
      <div className="about-container">
        <h2>About Our Employee Shift Management System</h2>
        <p>
          Our Employee Shift Management System helps businesses organize work schedules, track shifts,
          and ensure smooth operations. With a user-friendly interface and powerful tools, managing
          employee shifts becomes effortless and efficient.
        </p>
        <ul className="feature-list">
          <li>📅 Easy shift scheduling</li>
          <li>👥 Employee management</li>
          <li>⏰ Real-time updates</li>
          <li>📊 Detailed reports</li>
        </ul>
        <button className="learn-more-btn">Learn More</button>
      </div>
    </section>
  );
}

export default AboutSystem;