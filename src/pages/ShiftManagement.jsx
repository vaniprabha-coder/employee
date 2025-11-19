import React, { useState } from "react";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./ShiftManagement.css";

// Predefined shift timings
const shiftTimings = {
  Morning: "09:00 AM - 05:00 PM",
  Evening: "01:00 PM - 09:00 PM",
  Night: "09:00 PM - 05:00 AM",
};

// Extended shift timings
const extendedShiftTimings = {
  Morning: "09:00 AM - 07:00 PM",
  Evening: "01:00 PM - 11:00 PM",
  Night: "09:00 PM - 07:00 AM",
};

const initialEmployees = [
  { id: 1, name: "Ajay", shift: "Morning", time: shiftTimings.Morning },
  { id: 2, name: "Sarah", shift: "Evening", time: shiftTimings.Evening },
  { id: 3, name: "Saravanan", shift: "Night", time: shiftTimings.Night },
  { id: 4, name: "Nila", shift: "Morning", time: shiftTimings.Morning },
  { id: 5, name: "Aathi", shift: "Evening", time: shiftTimings.Evening },
  { id: 6, name: "Hema", shift: "Night", time: shiftTimings.Night },
  { id: 7, name: "Koushik", shift: "Morning", time: shiftTimings.Morning },
  { id: 8, name: "Monica", shift: "Evening", time: shiftTimings.Evening },
  { id: 9, name: "Amir", shift: "Night", time: shiftTimings.Night },
  { id: 10, name: "Joy", shift: "Morning", time: shiftTimings.Morning },
  { id: 11, name: "Vijay", shift: "Morning", time: shiftTimings.Morning },
  { id: 12, name: "Malathi", shift: "Evening", time: shiftTimings.Evening },
  { id: 13, name: "Diwakar", shift: "Night", time: shiftTimings.Night },
  { id: 14, name: "Karthika", shift: "Morning", time: shiftTimings.Morning },
  { id: 15, name: "Kamal", shift: "Evening", time: shiftTimings.Evening },
];

const ShiftManagement = () => {
  const [employees, setEmployees] = useState(initialEmployees);
  const [shiftDate, setShiftDate] = useState(new Date());

  const handleChangeShift = (id, newShift) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id
          ? { ...emp, shift: newShift, time: shiftTimings[newShift] }
          : emp
      )
    );
  };

  const handleSwapShift = (id1, id2) => {
    setEmployees((prev) => {
      const emp1 = prev.find((e) => e.id === id1);
      const emp2 = prev.find((e) => e.id === id2);
      if (emp1 && emp2) {
        return prev.map((emp) =>
          emp.id === id1
            ? { ...emp, shift: emp2.shift, time: emp2.time }
            : emp.id === id2
            ? { ...emp, shift: emp1.shift, time: emp1.time }
            : emp
        );
      }
      return prev;
    });
  };

  const handleExtendShift = (id) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id
          ? { ...emp, time: extendedShiftTimings[emp.shift] }
          : emp
      )
    );
  };

  // Save shifts to backend
  const handleSave = async () => {
    try {
      const formattedDate = shiftDate.toISOString().split("T")[0];
      const res = await axios.post(
        "http://localhost/employee_backend/save_shift.php",
        { shift_date: formattedDate, employees },
        { headers: { "Content-Type": "application/json" } }
      );
      if (res.data && res.data.success) {
        alert("✅ " + res.data.message);
      } else {
        alert("❌ Error: " + (res.data?.message || "Unknown error"));
      }
    } catch (err) {
      console.error(err);
      alert("❌ Server error while saving shifts. Check console.");
    }
  };

  return (
    <div className="shift-container">
      <h2 className="shift-title">Employee Shift Management</h2>

      {/* Shift Date Picker */}
      <div
        className="shift-date-picker"
        style={{
          marginBottom: "25px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          justifyContent: "center",
        }}
      >
        <label
          style={{
            color: "black",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          Shift Date:
        </label>

        <DatePicker
          selected={shiftDate}
          onChange={(date) => setShiftDate(date)}
          dateFormat="dd-MM-yyyy"
          showPopperArrow={false}
          className="calendar-input"
          placeholderText="Select shift date"
          popperPlacement="bottom"
        />

        <button
          onClick={handleSave}
          style={{
            padding: "8px 14px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          💾 Save Shifts
        </button>
      </div>

      {/* Shift Table */}
      <table className="shift-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Current Shift</th>
            <th>Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.shift}</td>
              <td>{emp.time}</td>
              <td className="actions">
                <select
                  value={emp.shift}
                  onChange={(e) => handleChangeShift(emp.id, e.target.value)}
                  className="dropdown"
                >
                  <option value="Morning">Morning</option>
                  <option value="Evening">Evening</option>
                  <option value="Night">Night</option>
                </select>

                <button
                  onClick={() => {
                    const id2 = prompt("Enter employee ID to swap with:");
                    if (id2) handleSwapShift(emp.id, parseInt(id2));
                  }}
                  className="btn swap"
                >
                  Swap
                </button>

                <button
                  onClick={() => handleExtendShift(emp.id)}
                  className="btn extend"
                >
                  Extend
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShiftManagement;