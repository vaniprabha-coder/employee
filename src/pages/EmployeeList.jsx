import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./EmployeeList.css";

function EmployeeList() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch employees from backend
  const fetchEmployees = async () => {
    try {
      const res = await axios.get(
        "http://localhost/employee_backend/get_employees.php"
      );
      if (res.data.success) {
        setEmployees(res.data.employees);
      } else {
        alert("❌ Error: " + res.data.message);
      }
    } catch (error) {
      console.error(error);
      alert("❌ Server error while fetching employees.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="employee-list-container">
      <h2 className="employee-list-heading">Employee List</h2> {/* ✅ Black heading */}
      <button className="add-btn" onClick={() => navigate("/add-employee")}>
        + Add Employee
      </button>

      {loading ? (
        <p>Loading employees...</p>
      ) : employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Position</th>
              <th>DOB</th>
              <th>Gender</th>
              <th>Salary</th>
              <th>Joining Date</th>
              <th>Location</th>
              <th>Account Number</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>{emp.position}</td>
                <td>{emp.dob}</td>
                <td>{emp.gender}</td>
                <td>{emp.salary}</td>
                <td>{emp.joining_date}</td>
                <td>{emp.location}</td>
                <td>{emp.account}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeList;