import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Attendance.css";

function Attendance() {
  const navigate = useNavigate();

  // ✅ Default today’s date
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  // ✅ Employees list (15)
  const [employees, setEmployees] = useState([
    { id: 1, name: "Ajay", position: "Software Developer", status: "Present" },
    { id: 2, name: "Jeni Poncy", position: "Frontend Developer", status: "Absent" },
    { id: 3, name: "Saravanan", position: "Backend Developer", status: "Leave" },
    { id: 4, name: "Nila", position: "Full Stack Developer", status: "Present" },
    { id: 5, name: "Aathi", position: "UI/UX Designer", status: "Present" },
    { id: 6, name: "Hema", position: "QA Engineer", status: "Absent" },
    { id: 7, name: "Koushik", position: "Project Manager", status: "Present" },
    { id: 8, name: "Monica", position: "Product Manager", status: "Leave" },
    { id: 9, name: "Amir", position: "Business Analyst", status: "Present" },
    { id: 10, name: "Joy", position: "Tech Support Engineer", status: "Absent" },
    { id: 11, name: "Vijay", position: "DB Administrator", status: "Present" },
    { id: 12, name: "Malathi", position: "Security Engineer", status: "Present" },
    { id: 13, name: "Diwakar", position: "Mobile App Developer", status: "Leave" },
    { id: 14, name: "Karthika", position: "Software Assistant", status: "Present" },
    { id: 15, name: "Esakkiammal", position: "Frontend Developer", status: "Absent" },
  ]);

  // ✅ Handle status change
  const handleStatusChange = (id, newStatus) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, status: newStatus } : emp
      )
    );
  };

  // ✅ Save Attendance (POST to PHP)
  const handleSave = async () => {
    const attendanceData = employees.map((emp) => ({
      emp_id: emp.id,
      emp_name: emp.name,
      status: emp.status,
    }));

    console.log("Sending data:", { date: selectedDate, attendance: attendanceData });

    try {
      const res = await axios.post(
        "http://localhost/employee_backend/save_attendance.php",
        { date: selectedDate, attendance: attendanceData },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Server response:", res.data);

      if (res.data && res.data.success) {
        alert("✅ " + res.data.message);
      } else {
        alert("❌ Error: " + (res.data?.message || "Unknown error"));
      }
    } catch (err) {
      console.error("Error while saving:", err);
      alert("❌ Server error while saving attendance. Check console for details.");
    }
  };

  return (
    <div className="attendance-page">
      <h2>Attendance Tracking</h2>
      <p>Select a date and mark attendance for each employee</p>

      {/* Date Picker */}
      <div className="date-picker">
        <label>Select Date: </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>

      {/* Buttons */}
      <div className="form-buttons">
        <button type="button" onClick={() => navigate("/")}>
          ← Back to Home
        </button>
        <button type="button" onClick={handleSave}>
          💾 Save Attendance
        </button>
      </div>

      {/* Attendance Table */}
      <div className="attendance-table-card">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Employee Name</th>
              <th>Position</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.position}</td>
                <td>
                  <select
                    value={emp.status}
                    onChange={(e) => handleStatusChange(emp.id, e.target.value)}
                  >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Leave">Leave</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;