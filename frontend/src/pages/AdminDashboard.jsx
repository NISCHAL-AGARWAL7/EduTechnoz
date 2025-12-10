// src/AdminDashboard.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Overview" },
    { id: "mentors", label: "Mentors" },
    { id: "students", label: "Students" },
    { id: "courses", label: "Courses" },
    { id: "batches", label: "Batches" },
    { id: "payments", label: "Payments" },
    { id: "settings", label: "Settings" },
  ];

  // Dummy data – replace with API data later
  const stats = [
    { label: "Total Students", value: "1,280" },
    { label: "Active Mentors", value: "24" },
    { label: "Live Courses", value: "12" },
    { label: "Monthly Revenue", value: "₹2.4L" },
  ];

  const recentStudents = [
    { name: "Riya Sharma", email: "riya@example.com", course: "MERN Career Program", status: "Active" },
    { name: "Ayush Verma", email: "ayush@example.com", course: "Data Analyst Program", status: "Trial" },
    { name: "Mehak Jain", email: "mehak@example.com", course: "Frontend Developer Track", status: "Active" },
    { name: "Kunal Singh", email: "kunal@example.com", course: "Placement Prep Track", status: "Inactive" },
  ];

  const mentors = [
    { name: "Ankit Verma", role: "Founder & Lead Mentor", expertise: "MERN, System Design", students: 210 },
    { name: "Neha Gupta", role: "Data Mentor", expertise: "SQL, Power BI, Excel", students: 120 },
    { name: "Rohit Kumar", role: "DSA Mentor", expertise: "DSA, CP, Java", students: 180 },
  ];

  const courses = [
    { name: "MERN Full-Stack Career Program", students: 380, status: "Active", price: "₹5,999" },
    { name: "Data Analyst Job-Ready Program", students: 260, status: "Active", price: "₹4,999" },
    { name: "Frontend Developer Track", students: 190, status: "Draft", price: "₹3,999" },
  ];

  const batches = [
    { name: "MERN – Jan 2026", course: "MERN Career Program", students: 60, status: "Ongoing" },
    { name: "DA – Dec 2025", course: "Data Analyst Program", students: 45, status: "Ongoing" },
    { name: "Placement – Winter 2025", course: "Placement Prep Track", students: 80, status: "Completed" },
  ];

  const payments = [
    { name: "Riya Sharma", course: "MERN Career Program", amount: "₹5,999", date: "08 Dec 2025", status: "Success" },
    { name: "Ayush Verma", course: "Data Analyst Program", amount: "₹4,999", date: "07 Dec 2025", status: "Pending" },
    { name: "Mehak Jain", course: "Frontend Developer Track", amount: "₹3,999", date: "05 Dec 2025", status: "Success" },
  ];

  // ================== CHART DATA ==================
  const revenueData = [
    { month: "Jul", revenue: 120000 },
    { month: "Aug", revenue: 145000 },
    { month: "Sep", revenue: 160000 },
    { month: "Oct", revenue: 185000 },
    { month: "Nov", revenue: 210000 },
    { month: "Dec", revenue: 240000 },
  ];

  const studentsMonthlyData = [
    { month: "Jul", students: 80 },
    { month: "Aug", students: 95 },
    { month: "Sep", students: 110 },
    { month: "Oct", students: 130 },
    { month: "Nov", students: 150 },
    { month: "Dec", students: 170 },
  ];

  const courseShareData = [
    { name: "MERN", value: 380 },
    { name: "Data Analyst", value: 260 },
    { name: "Frontend", value: 190 },
    { name: "Placement", value: 120 },
  ];

  const PIE_COLORS = ["#d96a87", "#f97373", "#fbbf77", "#4ade80"];

  const handleLogout = () => {
    navigate("/login");
  };

  const renderOverview = () => (
    <>
      <div className="adm-section-header">
        <h2>Dashboard Overview</h2>
        <p>Quick snapshot of SkillGenie’s performance and activity.</p>
      </div>

      {/* TOP STATS */}
      <div className="adm-stats-grid">
        {stats.map((s) => (
          <div key={s.label} className="adm-stat-card">
            <div className="adm-stat-label">{s.label}</div>
            <div className="adm-stat-value">{s.value}</div>
          </div>
        ))}
      </div>

      {/* CHARTS ROW */}
      <div className="adm-charts-grid">
        <div className="adm-chart-card">
          <div className="adm-card-header">
            <h3>Monthly revenue</h3>
            <span className="adm-chip">Last 6 months</span>
          </div>
          <div className="adm-chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <Tooltip
                  formatter={(value) => [`₹${value.toLocaleString()}`, "Revenue"]}
                  contentStyle={{ fontSize: 11 }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#d96a87"
                  strokeWidth={2.4}
                  dot={{ r: 3, strokeWidth: 1, stroke: "#fff" }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="adm-chart-card">
          <div className="adm-card-header">
            <h3>New students</h3>
            <span className="adm-chip adm-chip-soft">Admissions trend</span>
          </div>
          <div className="adm-chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studentsMonthlyData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <Tooltip contentStyle={{ fontSize: 11 }} />
                <Bar dataKey="students" radius={[6, 6, 0, 0]} fill="#f97373" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="adm-chart-card adm-chart-card--small">
          <div className="adm-card-header">
            <h3>Students per program</h3>
          </div>
          <div className="adm-chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={courseShareData}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={60}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {courseShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value} students`, name]}
                  contentStyle={{ fontSize: 11 }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconSize={8}
                  wrapperStyle={{ fontSize: 11 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* TABLES ROW */}
      <div className="adm-two-column">
        <div className="adm-card">
          <div className="adm-card-header">
            <h3>Recent Students</h3>
            <button className="adm-link-btn">View all</button>
          </div>
          <table className="adm-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentStudents.map((st) => (
                <tr key={st.email}>
                  <td>
                    <div className="adm-user-cell">
                      <div className="adm-avatar-sm">{st.name[0]}</div>
                      <div>
                        <div className="adm-user-name">{st.name}</div>
                        <div className="adm-user-email">{st.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{st.course}</td>
                  <td>
                    <span className={`adm-status-pill adm-status-${st.status.toLowerCase()}`}>
                      {st.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="adm-card">
          <div className="adm-card-header">
            <h3>Active Batches</h3>
            <button className="adm-link-btn">Create batch</button>
          </div>
          <table className="adm-table">
            <thead>
              <tr>
                <th>Batch</th>
                <th>Course</th>
                <th>Students</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((b) => (
                <tr key={b.name}>
                  <td>{b.name}</td>
                  <td>{b.course}</td>
                  <td>{b.students}</td>
                  <td>
                    <span className={`adm-status-pill adm-status-${b.status.toLowerCase()}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );

  const renderMentors = () => (
    <div className="adm-card">
      <div className="adm-card-header">
        <h3>Mentors</h3>
        <button className="adm-primary-btn">Add mentor</button>
      </div>
      <table className="adm-table">
        <thead>
          <tr>
            <th>Mentor</th>
            <th>Role</th>
            <th>Expertise</th>
            <th>Students</th>
          </tr>
        </thead>
        <tbody>
          {mentors.map((m) => (
            <tr key={m.name}>
              <td>
                <div className="adm-user-cell">
                  <div className="adm-avatar-sm">{m.name[0]}</div>
                  <div>
                    <div className="adm-user-name">{m.name}</div>
                  </div>
                </div>
              </td>
              <td>{m.role}</td>
              <td>{m.expertise}</td>
              <td>{m.students}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderStudents = () => (
    <div className="adm-card">
      <div className="adm-card-header">
        <h3>Students</h3>
        <div className="adm-card-actions">
          <input className="adm-input" placeholder="Search by name or email" />
          <button className="adm-outline-btn">Upload via Excel</button>
        </div>
      </div>
      <table className="adm-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {recentStudents.map((st) => (
            <tr key={st.email}>
              <td>
                <div className="adm-user-cell">
                  <div className="adm-avatar-sm">{st.name[0]}</div>
                  <div>
                    <div className="adm-user-name">{st.name}</div>
                    <div className="adm-user-email">{st.email}</div>
                  </div>
                </div>
              </td>
              <td>{st.course}</td>
              <td>
                <span className={`adm-status-pill adm-status-${st.status.toLowerCase()}`}>
                  {st.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderCourses = () => (
    <div className="adm-card">
      <div className="adm-card-header">
        <h3>Courses</h3>
        <button className="adm-primary-btn">Create course</button>
      </div>
      <table className="adm-table">
        <thead>
          <tr>
            <th>Course</th>
            <th>Students</th>
            <th>Status</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.name}>
              <td>{c.name}</td>
              <td>{c.students}</td>
              <td>
                <span className={`adm-status-pill adm-status-${c.status.toLowerCase()}`}>
                  {c.status}
                </span>
              </td>
              <td>{c.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderBatches = () => (
    <div className="adm-card">
      <div className="adm-card-header">
        <h3>Batches</h3>
        <button className="adm-primary-btn">New batch</button>
      </div>
      <table className="adm-table">
        <thead>
          <tr>
            <th>Batch</th>
            <th>Course</th>
            <th>Students</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {batches.map((b) => (
            <tr key={b.name}>
              <td>{b.name}</td>
              <td>{b.course}</td>
              <td>{b.students}</td>
              <td>
                <span className={`adm-status-pill adm-status-${b.status.toLowerCase()}`}>
                  {b.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderPayments = () => (
    <div className="adm-card">
      <div className="adm-card-header">
        <h3>Payments</h3>
        <button className="adm-outline-btn">Export report</button>
      </div>
      <table className="adm-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p, idx) => (
            <tr key={idx}>
              <td>{p.name}</td>
              <td>{p.course}</td>
              <td>{p.amount}</td>
              <td>{p.date}</td>
              <td>
                <span className={`adm-status-pill adm-status-${p.status.toLowerCase()}`}>
                  {p.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderSettings = () => (
    <div className="adm-two-column">
      <div className="adm-card">
        <div className="adm-card-header">
          <h3>Platform settings</h3>
        </div>
        <div className="adm-form-group">
          <label>Platform name</label>
          <input className="adm-input" defaultValue="SkillGenie" />
        </div>
        <div className="adm-form-group">
          <label>Support email</label>
          <input className="adm-input" defaultValue="support@skillgenie.in" />
        </div>
        <button className="adm-primary-btn">Save settings</button>
      </div>

      <div className="adm-card">
        <div className="adm-card-header">
          <h3>Admin account</h3>
        </div>
        <div className="adm-form-group">
          <label>Admin name</label>
          <input className="adm-input" defaultValue="Admin" />
        </div>
        <div className="adm-form-group">
          <label>Change password</label>
          <input className="adm-input" type="password" placeholder="New password" />
        </div>
        <button className="adm-outline-btn">Update password</button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return renderOverview();
      case "mentors":
        return renderMentors();
      case "students":
        return renderStudents();
      case "courses":
        return renderCourses();
      case "batches":
        return renderBatches();
      case "payments":
        return renderPayments();
      case "settings":
        return renderSettings();
      default:
        return renderOverview();
    }
  };

  return (
    <>
      <style>{`
        :root {
          --pink: #d96a87;
          --pink-dark: #c35774;
          --dark: #07372f;
          --bg: #f3f4f6;
          --card-bg: #ffffff;
          --border-subtle: #e5e7eb;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          background: var(--bg);
        }

        .adm-layout {
          display: grid;
          grid-template-columns: 260px minmax(0, 1fr);
          height: 100vh;
          background: var(--bg);
        }

        /* SIDEBAR */
        .adm-sidebar {
          background: #0f172a;
          color: #e5e7eb;
          display: flex;
          flex-direction: column;
          padding: 18px 16px;
        }

        .adm-sidebar-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 10px 18px;
          margin-bottom: 6px;
        }

        .adm-sidebar-logo-icon {
          width: 28px;
          height: 28px;
          border-radius: 999px;
          background: rgba(249, 115, 129, 0.16);
          border: 1px solid rgba(249, 115, 129, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: var(--pink);
          font-weight: 700;
        }

        .adm-sidebar-logo-text {
          font-weight: 700;
          font-size: 18px;
        }

        .adm-sidebar-label {
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #6b7280;
          padding: 12px 10px 4px;
        }

        .adm-sidebar-nav {
          margin-top: 4px;
          flex: 1;
        }

        .adm-sidebar-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 10px;
          margin-bottom: 4px;
          border-radius: 999px;
          cursor: pointer;
          font-size: 14px;
          color: #9ca3af;
          transition: background 0.22s ease, color 0.22s ease, transform 0.18s ease;
        }

        .adm-sidebar-item span:first-child {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          background: transparent;
        }

        .adm-sidebar-item:hover {
          background: rgba(148, 163, 184, 0.14);
          color: #e5e7eb;
          transform: translateY(-1px);
        }

        .adm-sidebar-item.active {
          background: rgba(217, 106, 135, 0.18);
          color: #f9fafb;
        }

        .adm-sidebar-item.active span:first-child {
          background: var(--pink);
        }

        .adm-sidebar-footer {
          padding-top: 12px;
          border-top: 1px solid rgba(55, 65, 81, 0.8);
          margin-top: 12px;
        }

        .adm-logout-btn {
          width: 100%;
          padding: 8px 12px;
          border-radius: 999px;
          border: 1px solid rgba(248, 113, 113, 0.6);
          background: transparent;
          color: #fecaca;
          font-size: 13px;
          cursor: pointer;
          transition: background 0.22s ease, transform 0.18s ease;
        }

        .adm-logout-btn:hover {
          background: rgba(248, 113, 113, 0.14);
          transform: translateY(-1px);
        }

        /* MAIN AREA */
        .adm-main {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .adm-header {
          height: 64px;
          background: #ffffff;
          border-bottom: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
        }

        .adm-header-left {
          display: flex;
          flex-direction: column;
        }

        .adm-header-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--dark);
        }

        .adm-header-subtitle {
          font-size: 12px;
          color: #6b7280;
        }

        .adm-header-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .adm-search {
          position: relative;
        }

        .adm-search input {
          padding: 7px 10px;
          padding-left: 28px;
          border-radius: 999px;
          border: 1px solid var(--border-subtle);
          font-size: 13px;
          outline: none;
          min-width: 220px;
        }

        .adm-search-icon {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 11px;
          color: #9ca3af;
        }

        .adm-header-admin {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }

        .adm-avatar {
          width: 32px;
          height: 32px;
          border-radius: 999px;
          background: #fee2e2;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: var(--pink-dark);
          font-size: 14px;
        }

        .adm-admin-info span:first-child {
          font-weight: 500;
        }

        .adm-admin-info span:last-child {
          font-size: 11px;
          color: #6b7280;
        }

        .adm-content {
          flex: 1;
          overflow-y: auto;
          padding: 18px 24px 24px;
        }

        .adm-section-header h2 {
          margin: 0;
          font-size: 20px;
          font-weight: 700;
          color: var(--dark);
        }

        .adm-section-header p {
          margin: 4px 0 18px;
          font-size: 13px;
          color: #6b7280;
        }

        /* CARDS & TABLES */
        .adm-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 16px;
          margin-bottom: 18px;
        }

        .adm-stat-card {
          background: var(--card-bg);
          border-radius: 18px;
          padding: 14px 16px;
          border: 1px solid var(--border-subtle);
          box-shadow: 0 8px 18px rgba(15, 23, 42, 0.04);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .adm-stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 30px rgba(15, 23, 42, 0.12);
        }

        .adm-stat-label {
          font-size: 12px;
          color: #6b7280;
        }

        .adm-stat-value {
          font-size: 22px;
          font-weight: 700;
          margin-top: 6px;
          color: var(--dark);
        }

        /* CHARTS GRID */
        .adm-charts-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.5fr) minmax(0, 1.2fr) minmax(0, 0.9fr);
          gap: 16px;
          margin-bottom: 18px;
        }

        .adm-chart-card {
          background: var(--card-bg);
          border-radius: 20px;
          padding: 14px 16px 10px;
          border: 1px solid var(--border-subtle);
          box-shadow: 0 10px 26px rgba(15, 23, 42, 0.06);
          display: flex;
          flex-direction: column;
        }

        .adm-chart-card--small {
          min-width: 220px;
        }

        .adm-chart-wrapper {
          margin-top: 6px;
          flex: 1;
          min-height: 200px;
        }

        .adm-chip {
          font-size: 11px;
          padding: 4px 10px;
          border-radius: 999px;
          background: #fef2f2;
          color: #b91c1c;
          border: 1px solid #fecaca;
        }

        .adm-chip-soft {
          background: #eff6ff;
          color: #1d4ed8;
          border-color: #bfdbfe;
        }

        .adm-two-column {
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(0, 1.1fr);
          gap: 16px;
          margin-top: 12px;
        }

        .adm-card {
          background: var(--card-bg);
          border-radius: 20px;
          padding: 16px 16px 12px;
          border: 1px solid var(--border-subtle);
          box-shadow: 0 10px 26px rgba(15,23,42,0.06);
        }

        .adm-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }

        .adm-card-header h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 600;
          color: var(--dark);
        }

        .adm-card-actions {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .adm-input {
          border-radius: 999px;
          border: 1px solid var(--border-subtle);
          padding: 6px 10px;
          font-size: 13px;
          outline: none;
        }

        .adm-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }

        .adm-table th,
        .adm-table td {
          text-align: left;
          padding: 8px 6px;
          border-bottom: 1px solid #f3f4f6;
        }

        .adm-table th {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #9ca3af;
        }

        .adm-table tr:last-child td {
          border-bottom: none;
        }

        .adm-user-cell {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .adm-avatar-sm {
          width: 26px;
          height: 26px;
          border-radius: 999px;
          background: #fef2f2;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
          color: var(--pink-dark);
        }

        .adm-user-name {
          font-weight: 500;
          color: #111827;
        }

        .adm-user-email {
          font-size: 11px;
          color: #6b7280;
        }

        .adm-status-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 500;
        }

        .adm-status-active {
          background: #dcfce7;
          color: #166534;
        }

        .adm-status-inactive {
          background: #fee2e2;
          color: #b91c1c;
        }

        .adm-status-trial {
          background: #fef3c7;
          color: #92400e;
        }

        .adm-status-ongoing {
          background: #e0f2fe;
          color: #075985;
        }

        .adm-status-completed {
          background: #ede9fe;
          color: #4c1d95;
        }

        .adm-status-success {
          background: #dcfce7;
          color: #166534;
        }

        .adm-status-pending {
          background: #fef9c3;
          color: #854d0e;
        }

        .adm-status-draft {
          background: #f3f4f6;
          color: #4b5563;
        }

        /* BUTTONS */
        .adm-link-btn {
          background: none;
          border: none;
          color: var(--pink);
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: underline;
        }

        .adm-primary-btn {
          padding: 7px 16px;
          border-radius: 999px;
          border: none;
          background: var(--pink);
          color: #ffffff;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(217,106,135,0.42);
          transition: background 0.22s ease, transform 0.18s ease, box-shadow 0.22s ease;
        }

        .adm-primary-btn:hover {
          background: var(--pink-dark);
          transform: translateY(-1px);
          box-shadow: 0 12px 28px rgba(217,106,135,0.58);
        }

        .adm-outline-btn {
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid var(--pink);
          background: transparent;
          color: var(--pink);
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.22s ease, color 0.22s ease;
        }

        .adm-outline-btn:hover {
          background: var(--pink);
          color: #ffffff;
        }

        .adm-form-group {
          margin-bottom: 10px;
        }

        .adm-form-group label {
          display: block;
          font-size: 12px;
          margin-bottom: 4px;
          color: #4b5563;
        }

        /* RESPONSIVE */
        @media (max-width: 1200px) {
          .adm-charts-grid {
            grid-template-columns: minmax(0, 1.4fr) minmax(0, 1.3fr);
            grid-auto-rows: auto;
          }
          .adm-chart-card--small {
            grid-column: 1 / -1;
            min-height: 220px;
          }
        }

        @media (max-width: 960px) {
          .adm-layout {
            grid-template-columns: 210px minmax(0, 1fr);
          }
          .adm-two-column {
            grid-template-columns: 1fr;
          }
          .adm-charts-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .adm-layout {
            grid-template-columns: 1fr;
          }
          .adm-sidebar {
            display: none;
          }
          .adm-search input {
            display: none;
          }
        }
      `}</style>

      <div className="adm-layout">
        {/* SIDEBAR */}
        <aside className="adm-sidebar">
          <div className="adm-sidebar-logo">
            <div className="adm-sidebar-logo-icon">&lt;/&gt;</div>
            <div>
              <div className="adm-sidebar-logo-text">SkillGenie</div>
              <div style={{ fontSize: 11, color: "#9ca3af" }}>Admin panel</div>
            </div>
          </div>

          <div className="adm-sidebar-label">Main</div>
          <nav className="adm-sidebar-nav">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className={`adm-sidebar-item ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={() => setActiveSection(item.id)}
              >
                <span></span>
                <span>{item.label}</span>
              </div>
            ))}
          </nav>

          <div className="adm-sidebar-footer">
            <button className="adm-logout-btn" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="adm-main">
          <header className="adm-header">
            <div className="adm-header-left">
              <div className="adm-header-title">
                {activeSection === "overview"
                  ? "Dashboard"
                  : activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
              </div>
              <div className="adm-header-subtitle">
                Manage learners, mentors, courses and batches from one place.
              </div>
            </div>
            <div className="adm-header-right">
              <div className="adm-search">
                <span className="adm-search-icon">🔍</span>
                <input placeholder="Search students, mentors, courses..." />
              </div>
              <div className="adm-header-admin">
                <div className="adm-avatar">A</div>
                <div className="adm-admin-info">
                  <span>Admin</span>
                  <br />
                  <span>Super administrator</span>
                </div>
              </div>
            </div>
          </header>

          <main className="adm-content">{renderContent()}</main>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
