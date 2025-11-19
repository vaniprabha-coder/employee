import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import EmployeeList from "./pages/EmployeeList";
import Reports from "./pages/Reports";
import ShiftManagement from "./pages/ShiftManagement";
import AddEmployee from "./pages/AddEmployee";
import LeaveManagement from "./pages/LeaveManagement";
import Attendance from "./pages/Attendance";
import Dashboard from "./pages/Dashboard";
import SalaryManagement from "./pages/SalaryManagement";
import Login from "./pages/login"; // ✅ new login page import

// Dashboard Layout with Sidebar
function DashboardLayout({ children, onLogout }) {
  return (
    <div style={{ display: "flex", minHeight: "80vh" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: "220px",
          backgroundColor: "#2C3E50",
          color: "white",
          padding: "20px",
          position: "sticky",
          top: 0,
          height: "135vh",
        }}
      >
        <h2 style={{ fontSize: "20px", marginBottom: "20px" }}>Dashboard</h2>
        <nav>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "2.2" }}>
            <li><Link to="/" style={{ color: "white", textDecoration: "none" }}>🏠 Home</Link></li>
            <li><Link to="/employees" style={{ color: "white", textDecoration: "none" }}>👥 Employees</Link></li>
            <li><Link to="/add-employee" style={{ color: "white", textDecoration: "none" }}>➕ Add Employee</Link></li>
            <li><Link to="/reports" style={{ color: "white", textDecoration: "none" }}>📊 Reports</Link></li>
            <li><Link to="/attendance" style={{ color: "white", textDecoration: "none" }}>🕒 Attendance</Link></li>
            <li><Link to="/leave-management" style={{ color: "white", textDecoration: "none" }}>📅 Leave Management</Link></li>
            <li><Link to="/shift-management" style={{ color: "white", textDecoration: "none" }}>🗂 Shift Management</Link></li>
            <li><Link to="/salarymanagement" style={{ color: "white", textDecoration: "none" }}>💰 Salary Management</Link></li>
            <li>
              <button
                onClick={onLogout}
                style={{
                  background: "#e74c3c",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginTop: "20px",
                }}
              >
                🚪 Logout
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Content */}
      <section style={{ flex: 1, padding: "20px", background: "#F4F6F8" }}>
        {children}
      </section>
    </div>
  );
}

// Main App
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      {isLoggedIn ? (
        <>
          <Header />
          <Routes>
            <Route path="/" element={<DashboardLayout onLogout={() => setIsLoggedIn(false)}><Dashboard /></DashboardLayout>} />
            <Route path="/employees" element={<DashboardLayout onLogout={() => setIsLoggedIn(false)}><EmployeeList /></DashboardLayout>} />
            <Route path="/add-employee" element={<DashboardLayout onLogout={() => setIsLoggedIn(false)}><AddEmployee /></DashboardLayout>} />
            <Route path="/reports" element={<DashboardLayout onLogout={() => setIsLoggedIn(false)}><Reports /></DashboardLayout>} />
            <Route path="/shift-management" element={<DashboardLayout onLogout={() => setIsLoggedIn(false)}><ShiftManagement /></DashboardLayout>} />
            <Route path="/leave-management" element={<DashboardLayout onLogout={() => setIsLoggedIn(false)}><LeaveManagement /></DashboardLayout>} />
            <Route path="/attendance" element={<DashboardLayout onLogout={() => setIsLoggedIn(false)}><Attendance /></DashboardLayout>} />
            <Route path="/salaryManagement" element={<DashboardLayout onLogout={() => setIsLoggedIn(false)}><SalaryManagement /></DashboardLayout>} />
          </Routes>
          <Footer />
        </>
      ) : (
        <Login onLogin={setIsLoggedIn} />
      )}
    </Router>
  );
}

export default App;