import React from 'react';
import Monitoring from './Monitoring';
import { Routes, Route, Navigate } from 'react-router-dom';

const StudentDashboard = ({ user, reports, onLogout }) => {
  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>LUCT Portal - Student</h2>
        <nav>
          <ul>
            <li><a href="/student/monitoring">Monitoring</a></li>
          </ul>
        </nav>
      </div>

      <div className="main-content">
        <div className="header">
          <h1>Student Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Navigate to="monitoring" />} />
          <Route path="monitoring" element={<Monitoring reports={reports} />} />
        </Routes>
      </div>
    </div>
  );
};

export default StudentDashboard;
