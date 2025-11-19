import React from "react";
import "./Testimonials.css";

const Testimonials = () => {
  const reviews = [
    { name: "John David", role: "Shift Manager",
      text: "This platform made scheduling effortless. Our productivity improved drastically!" },
    { name: "Priya Sharma", role: "HR Head",
      text: "Very user-friendly and reliable. Employee coordination has never been easier." },
    { name: "Michael Lee", role: "Operations Lead",
      text: "Excellent dashboard and analytics. Makes shift tracking a breeze!" },
  ];

  return (
    <section className="testimonials">
      <div className="t-container">
        <h2 className="t-title">What Our Clients Say</h2>
        <div className="t-grid">
          {reviews.map((r, i) => (
            <div key={i} className="t-card">
              <p className="t-text">“{r.text}”</p>
              <h4 className="t-name">{r.name}</h4>
              <span className="t-role">{r.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
