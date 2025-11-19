import React from "react";
import "./Intro.css";
import introImage from "../assets/background.jpg"; // unga image path

function Intro() {
  return (
    <section className="intro-section">
      <div className="intro-container">
        <div className="intro-image">
          <img src={introImage} alt="Employee Management" />
        </div>
        <div className="intro-text">
          <h2>Employee Management System</h2>
          <p>
            Welcome to the Employee Management System! This system helps you manage your employees efficiently, 
            track attendance, leave, and maintain all records in one place.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Intro;