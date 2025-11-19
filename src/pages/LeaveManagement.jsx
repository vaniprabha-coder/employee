import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./LeaveManagement.css";

function LeaveManagement() {
  const navigate = useNavigate();

  // Employee list
  const employees = [
    { id: 1, name: "Ajay" },
    { id: 2, name: "Sarah" },
    { id: 3, name: "Saravanan" },
    { id: 4, name: "Nila" },
    { id: 5, name: "Aathi" },
    { id: 6, name: "Hema" },
    { id: 7, name: "Koushik" },
    { id: 8, name: "Monica" },
    { id: 9, name: "Amir" },
    { id: 10, name: "Joy" },
    { id: 11, name: "Vijay" },
    { id: 12, name: "Malathi" },
    { id: 13, name: "Diwakar" },
    { id: 14, name: "Karthika" },
    { id: 15, name: "Kamal" },
  ];

  const [formData, setFormData] = useState({
    emp_id: "",
    leave_type: "",
    start_date: "",
    end_date: "",
  });

  const [leaves, setLeaves] = useState([]);

  // Fetch leaves
  const fetchLeaves = async () => {
    try {
      const res = await axios.get("http://localhost/employee_backend/get_leaves.php");
      if (res.data.success) {
        const updatedLeaves = res.data.leaves.map((leave) => ({
          ...leave,
          status: "Approved",
        }));
        setLeaves(updatedLeaves);
      }
    } catch (err) {
      console.error("Error fetching leaves:", err);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add Leave
  const handleAddLeave = async (e) => {
    e.preventDefault();
    if (!formData.emp_id || !formData.leave_type || !formData.start_date || !formData.end_date)
      return alert("Please fill all fields");

    try {
      const selectedEmployee = employees.find(
        (emp) => emp.id === parseInt(formData.emp_id)
      );
      const payload = {
        emp_id: parseInt(formData.emp_id),
        emp_name: selectedEmployee.name,
        leave_type: formData.leave_type,
        start_date: formData.start_date,
        end_date: formData.end_date,
        status: "Approved",
      };

      const res = await axios.post(
        "http://localhost/employee_backend/save_leave.php",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data.success) {
        alert("✅Leave saved successfully and a response has been sent to the employee’s registered mobile number.");
        setFormData({ emp_id: "", leave_type: "", start_date: "", end_date: "" });
        fetchLeaves();
      } else {
        alert("❌ " + res.data.message);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Server error while adding leave");
    }
  };

  return (
    <div className="leave-page">
      <h2>Leave Management</h2>
      <p>Manage all employee leaves here.</p>

      {/* Back Button */}
      <div className="form-buttons">
        <button type="button" onClick={() => navigate("/")}>
          ← Back to Home
        </button>
      </div>

      {/* Add Leave Form */}
      <div className="leave-form-card">
        <h3>Add New Leave</h3>
        <form className="leave-form" onSubmit={handleAddLeave}>
          <select
            name="emp_id"
            value={formData.emp_id}
            onChange={handleChange}
            required
            className="small-select"
          >
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name}
              </option>
            ))}
          </select>

          <select
            name="leave_type"
            value={formData.leave_type}
            onChange={handleChange}
            required
            className="small-select"
          >
            <option value="">Select Leave Type</option>
            <option value="Sick Leave">Sick Leave</option>
            <option value="Casual Leave">Casual Leave</option>
            <option value="Maternity Leave">Maternity Leave</option>
            <option value="Paternity Leave">Paternity Leave</option>
            <option value="Annual Leave">Annual Leave</option>
          </select>

          <input
            type="date"
            name="start_date"
            value={formData.start_date}
            onChange={handleChange}
            onKeyDown={(e) => e.preventDefault()}
            required
            className="date-picker"
          />

          <input
            type="date"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            onKeyDown={(e) => e.preventDefault()}
            required
            className="date-picker"
          />

          <button type="submit">Add Leave</button>
        </form>
      </div>

      {/* Leave Table */}
      <div className="leave-table-card">
        <table className="leave-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Leave Type</th>
              <th>From</th>
              <th>To</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.emp_name}</td>
                <td>{leave.leave_type}</td>
                <td>{leave.start_date}</td>
                <td>{leave.end_date}</td>
                <td>
                  <span
                    style={{
                      backgroundColor: "#28a745",
                      color: "white",
                      padding: "4px 8px",
                      borderRadius: "6px",
                      fontWeight: "bold",
                    }}
                  >
                    Approved
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeaveManagement;