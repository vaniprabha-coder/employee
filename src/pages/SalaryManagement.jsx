import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./SalaryManagement.css";

function SalaryManagement() {
  const navigate = useNavigate();

  const [salaryDate, setSalaryDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [employees, setEmployees] = useState([
    { emp_id: 1, emp_name: "Ajay", basic_salary: 50000, house_rent: 2000, dearness: 5000, medical: 1500, transport: 1500, pf: 1000, tax: 500, insurance: 500 },
    { emp_id: 2, emp_name: "Jeni Poncy", basic_salary: 45000, house_rent: 1800, dearness: 4500, medical: 1200, transport: 1000, pf: 900, tax: 450, insurance: 400 },
    { emp_id: 3, emp_name: "Saravanan", basic_salary: 55000, house_rent: 2500, dearness: 5500, medical: 1500, transport: 1500, pf: 1100, tax: 600, insurance: 500 },
    { emp_id: 4, emp_name: "Nila", basic_salary: 60000, house_rent: 3000, dearness: 6000, medical: 2000, transport: 1500, pf: 1200, tax: 700, insurance: 600 },
    { emp_id: 5, emp_name: "Aathi", basic_salary: 48000, house_rent: 1800, dearness: 4800, medical: 1200, transport: 1000, pf: 900, tax: 500, insurance: 400 },
    { emp_id: 6, emp_name: "Hema", basic_salary: 52000, house_rent: 2200, dearness: 5200, medical: 1600, transport: 1500, pf: 1000, tax: 550, insurance: 450 },
    { emp_id: 7, emp_name: "Koushik", basic_salary: 47000, house_rent: 1800, dearness: 4700, medical: 1300, transport: 1200, pf: 900, tax: 480, insurance: 420 },
    { emp_id: 8, emp_name: "Monica", basic_salary: 53000, house_rent: 2400, dearness: 5300, medical: 1700, transport: 1500, pf: 1100, tax: 600, insurance: 500 },
    { emp_id: 9, emp_name: "Amir", basic_salary: 49000, house_rent: 1900, dearness: 4900, medical: 1400, transport: 1200, pf: 950, tax: 500, insurance: 450 },
    { emp_id: 10, emp_name: "Joy", basic_salary: 56000, house_rent: 2600, dearness: 5600, medical: 1800, transport: 1600, pf: 1150, tax: 650, insurance: 550 },
    { emp_id: 11, emp_name: "Vijay", basic_salary: 51000, house_rent: 2200, dearness: 5100, medical: 1500, transport: 1400, pf: 1050, tax: 520, insurance: 480 },
    { emp_id: 12, emp_name: "Malathi", basic_salary: 54000, house_rent: 2500, dearness: 5400, medical: 1600, transport: 1500, pf: 1100, tax: 600, insurance: 500 },
    { emp_id: 13, emp_name: "Diwakar", basic_salary: 48000, house_rent: 1900, dearness: 4800, medical: 1300, transport: 1200, pf: 950, tax: 500, insurance: 450 },
    { emp_id: 14, emp_name: "Karthika", basic_salary: 57000, house_rent: 2700, dearness: 5700, medical: 1900, transport: 1600, pf: 1200, tax: 650, insurance: 600 },
    { emp_id: 15, emp_name: "Esakkiammal", basic_salary: 50000, house_rent: 2000, dearness: 5000, medical: 1500, transport: 1500, pf: 1000, tax: 500, insurance: 500 },
  ]);

  const [editingEmp, setEditingEmp] = useState(null);

  const calculateAllowance = (emp) =>
    emp.house_rent + emp.dearness + emp.medical + emp.transport;

  const calculateDeduction = (emp) => emp.pf + emp.tax + emp.insurance;

  const calculateNet = (emp) =>
    emp.basic_salary + calculateAllowance(emp) - calculateDeduction(emp);

  const handleSave = async () => {
    try {
      const res = await axios.post(
        "http://localhost/employee_backend/save_salary.php",
        { salary_date: salaryDate, employees },
        { headers: { "Content-Type": "application/json" } }
      );
      if (res.data?.success) alert("✅ " + res.data.message);
      else alert("❌ Error: " + (res.data?.message || "Unknown error"));
    } catch (err) {
      console.error(err);
      alert("❌ Server error while saving salary.");
    }
  };

  const handleEditClick = (emp) => {
    setEditingEmp({ ...emp });
  };

  const handleUpdate = () => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.emp_id === editingEmp.emp_id ? editingEmp : emp
      )
    );
    setEditingEmp(null);
    alert("✅ Employee details updated!");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditingEmp((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  return (
    <div className="salary-page">
      <h2>Salary Management</h2>
      <p>Detailed breakdown of allowances and deductions with edit option.</p>

      <div className="date-picker">
        <label>Salary Date: </label>
        <input
          type="date"
          value={salaryDate}
          onChange={(e) => setSalaryDate(e.target.value)}
        />
      </div>

      <div className="form-buttons">
        <button onClick={() => navigate("/")}>← Back to Home</button>
        <button onClick={handleSave}>💾 Save Salaries</button>
      </div>

      <div className="salary-table-card">
        <table className="salary-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Basic Salary</th>
              <th colSpan="4">Allowances</th>
              <th colSpan="3">Deductions</th>
              <th>Net Salary</th>
              <th>Actions</th>
            </tr>
            <tr className="sub-header">
              <th></th>
              <th></th>
              <th>House Rent</th>
              <th>Dearness</th>
              <th>Medical</th>
              <th>Transport</th>
              <th>PF</th>
              <th>Tax</th>
              <th>Insurance</th>
              <th></th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.emp_id}>
                <td style={{ fontWeight: "bold", color: "#000" }}>{emp.emp_name}</td>
                <td style={{ color: "#000" }}>{emp.basic_salary.toFixed(2)}</td>
                <td style={{ color: "#000" }}>{emp.house_rent.toFixed(2)}</td>
                <td style={{ color: "#000" }}>{emp.dearness.toFixed(2)}</td>
                <td style={{ color: "#000" }}>{emp.medical.toFixed(2)}</td>
                <td style={{ color: "#000" }}>{emp.transport.toFixed(2)}</td>
                <td style={{ color: "#000" }}>{emp.pf.toFixed(2)}</td>
                <td style={{ color: "#000" }}>{emp.tax.toFixed(2)}</td>
                <td style={{ color: "#000" }}>{emp.insurance.toFixed(2)}</td>
                <td style={{ fontWeight: "bold", color: "#000" }}>
                  {calculateNet(emp).toFixed(2)}
                </td>
                <td>
                  <button onClick={() => handleEditClick(emp)}>✏ Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingEmp && (
        <div className="edit-popup">
          <div className="edit-box">
            <h3>Edit: {editingEmp.emp_name}</h3>

            {[
              "house_rent",
              "dearness",
              "medical",
              "transport",
              "pf",
              "tax",
              "insurance",
            ].map((field) => (
              <div key={field}>
                <label>{field.replace("_", " ").toUpperCase()}:</label>
                <input
                  type="number"
                  name={field}
                  value={editingEmp[field]}
                  onChange={handleInputChange}
                  className="amount-input"
                />
              </div>
            ))}

            <div className="popup-buttons">
              <button onClick={handleUpdate}>💾 Update</button>
              <button onClick={() => setEditingEmp(null)}>❌ Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SalaryManagement;