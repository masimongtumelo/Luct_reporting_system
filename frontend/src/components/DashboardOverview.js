import React from 'react';
import { Link } from 'react-router-dom';

const DashboardOverview = ({ user, reports }) => {
  const totalClasses = new Set(reports.map(r => r.className)).size;
  const reportsThisMonth = reports.filter(r => {
    const reportDate = new Date(r.date);
    const now = new Date();
    return reportDate.getMonth() === now.getMonth() && reportDate.getFullYear() === now.getFullYear();
  }).length;
  const averageAttendance = reports.length > 0 ? 
    ((reports.reduce((sum, r) => sum + (r.actualStudents || 0), 0) / 
    (reports.reduce((sum, r) => sum + (r.totalStudents || 1), 0))) * 100).toFixed(1) : 0;
  const averageRating = reports.length > 0 ? 
    (reports.reduce((sum, r) => sum + (r.rating || 0), 0) / reports.length).toFixed(1) : 0;

  const recentReports = reports.slice(-5).reverse(); // latest 5 reports

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{totalClasses}</div>
          <div className="stat-label">Total Classes</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{reportsThisMonth}</div>
          <div className="stat-label">Reports This Month</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{averageAttendance}%</div>
          <div className="stat-label">Average Attendance</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{averageRating}</div>
          <div className="stat-label">Average Rating</div>
        </div>
      </div>

      <div className="card">
        <h3>Recent Reports</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Date</th>
              <th>Attendance</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {recentReports.map((report, idx) => (
              <tr key={idx}>
                <td>{report.courseName}</td>
                <td>{report.date}</td>
                <td>{report.actualStudents}/{report.totalStudents}</td>
                <td>{report.rating || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <Link to="new-report"><button className="submit-btn">Create New Report</button></Link>
          <Link to="classes"><button className="submit-btn" style={{ background: '#3498db' }}>Manage Classes</button></Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
