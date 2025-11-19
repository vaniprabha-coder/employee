import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddEmployee.css";

function AddEmployee() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    dob: "",
    gender: "",
    salary: "",
    joinDate: "",
    location: "",
    account: "",  // ✅ Added account field
  });

  // handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost/employee_backend/save_employee.php",
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          position: formData.position,
          dob: formData.dob,
          gender: formData.gender,
          salary: formData.salary,
          joining_date: formData.joinDate,
          location: formData.location,
          account: formData.account,  // ✅ Send account field to backend
        }
      );

      console.log("Response:", res.data);

      if (res.data.success) {
        alert("✅ Employee added successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          position: "",
          dob: "",
          gender: "",
          salary: "",
          joinDate: "",
          location: "",
          account: "",  // Reset account
        });
      } else {
        alert("❌ Error: " + res.data.message);
      }
    } catch (error) {
      console.error(error);
      alert("❌ Server error while saving employee.");
    }
  };

  return (
    <div className="add-employee-container">
      <h2>Add New Employee</h2>
      <p className="subtitle">
        Fill in the details below to register a new employee into the system.
      </p>

      <form onSubmit={handleSubmit} className="employee-form">
        {/* Name */}
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter employee name"
            required
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />
        </div>

        {/* Phone */}
        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />
        </div>

        {/* Position */}
        <div className="form-group">
          <label>Position</label>
          <select
            name="position"
            value={formData.position}
            onChange={handleChange}
            required
          >
            <option value="">Select Position</option>
            <option value="Software Development">Software Development</option>
            <option value="Frontend Development">Frontend Development</option>
            <option value="Backend Developer">Backend Developer</option>
            <option value="Full stack developer">Full stack developer</option>
            <option value="UI/UX designer">UI/UX designer</option>
            <option value="Quality Assurance Engineer">Quality Assurance Engineer</option>
            <option value="Project Manager">Project Manager</option>
            <option value="Product Manager">Product Manager</option>
            <option value="Business Analyst">Business Analyst</option>
            <option value="Technical Support Engineer">Technical Support Engineer</option>
             <option value="Database Administrator">Database Administrator</option>
              <option value="Security Engineer">Security Engineer</option>
               <option value="Mobile App Developer">Mobile App Developer</option>
                <option value="Software Assistant">Software Assistant</option>
                  <option value="Helper">Helper</option>
          </select>
        </div>

        {/* DOB */}
        <div className="form-group">
          <label>Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            required
          />
        </div>

        {/* Gender */}
        <div className="form-group">
          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Salary */}
        <div className="form-group">
          <label>Salary</label>
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="Enter salary"
            required
          />
        </div>

        {/* Joining Date */}
        <div className="form-group">
          <label>Joining Date</label>
          <input
            type="date"
            name="joinDate"
            value={formData.joinDate}
            onChange={handleChange}
            required
          />
        </div>

        {/* Location */}
        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter location"
            required
          />
        </div>

        {/* Account Number */}
        <div className="form-group">
          <label>Account Number</label>
          <input
            type="text"
            name="account"
            value={formData.account}
            onChange={handleChange}
            placeholder="Enter account number"
            required
          />
        </div>

        {/* Buttons */}
        <div className="form-buttons">
          <button type="submit" className="submit-btn">
            Add Employee
          </button>
          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/")}
          >
            ← Back to Home
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddEmployee;