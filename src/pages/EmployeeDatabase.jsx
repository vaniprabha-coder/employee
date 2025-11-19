import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EmployeeDatabase.css";

function EmployeeDatabase() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", phone: "9876543210", position: "Developer", dob: "1990-05-12", gender: "Male", salary: "50000", joinDate: "2023-01-15" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "9123456780", position: "Designer", dob: "1992-08-20", gender: "Female", salary: "45000", joinDate: "2023-02-01" },
  ]);

  const [search, setSearch] = useState("");

  // Filter employees based on search
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()) ||
      emp.position.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="employee-db-page">
      <h2>Employee Database</h2>
      <p>All employees data in one place.</p>

      {/* Back to Home Button */}
      <div className="form-buttons">
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name, email or position"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="employee-table-card">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Position</th>
              <th>DOB</th>
              <th>Gender</th>
              <th>Salary</th>
              <th>Joining Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>{emp.position}</td>
                <td>{emp.dob}</td>
                <td>{emp.gender}</td>
                <td>{emp.salary}</td>
                <td>{emp.joinDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeDatabase;