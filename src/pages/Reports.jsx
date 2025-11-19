import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./Reports.css";

function Report() {
  const [employees] = useState([
    { id: 1, name: "Ajay", role: "Software Developer" },
    { id: 2, name: "Jeni Poncy", role: "Frontend Developer" },
    { id: 3, name: "Saravanan", role: "Backend Developer" },
    { id: 4, name: "Nila", role: "Full Stack Developer" },
    { id: 5, name: "Aathi", role: "UI/UX Designer" },
    { id: 6, name: "Hema", role: "Quality Assurance Engineer" },
    { id: 7, name: "Koushik", role: "Project Manager" },
    { id: 8, name: "Monica", role: "Product Manager" },
    { id: 9, name: "Amir", role: "Business Analyst" },
    { id: 10, name: "Joy", role: "Technical Support Engineer" },
    { id: 11, name: "Vijay", role: "Database Administrator" },
    { id: 12, name: "Malathi", role: "Security Engineer" },
    { id: 13, name: "Diwakar", role: "Mobile App Developer" },
    { id: 14, name: "Karthika", role: "Software Assistant" },
    { id: 15, name: "Esakkiammal", role: "Frontend Developer" },
  ]);

  // Prepare chart data (count by role)
  const chartData = employees.reduce((acc, emp) => {
    const existing = acc.find((item) => item.role === emp.role);
    if (existing) existing.count += 1;
    else acc.push({ role: emp.role, count: 1 });
    return acc;
  }, []);

  return (
    <div className="report-page">
      <h2>Employee Report</h2>
      <p>Professional overview of employees by role</p>

      {/* Employee Table */}
      <div className="table-card">
        <table className="report-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Graph */}
      <div className="chart-card">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="role" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#7e57c2" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Report;