import React, { useState } from 'react';
import '../styles/App.css'; // ✅ Make sure this matches the actual location

const Monitoring = ({ reports = [], user }) => {
  const [filters, setFilters] = useState({
    course: '',
    lecturer: '',
    week: '',
    status: '',
  });

  // Filter reports based on role & filters
  const visibleReports = (user?.role === 'lecturer'
    ? reports.filter(r => r.lecturerName === user.name)
    : reports
  ).filter(r =>
    (filters.course ? r.courseName.toLowerCase().includes(filters.course.toLowerCase()) : true) &&
    (filters.lecturer ? r.lecturerName.toLowerCase().includes(filters.lecturer.toLowerCase()) : true) &&
    (filters.week ? r.week === filters.week : true) &&
    (filters.status
      ? filters.status === 'good'
        ? r.actualStudents / r.totalStudents >= 0.8
        : filters.status === 'warning'
        ? r.actualStudents / r.totalStudents >= 0.5
        : r.actualStudents / r.totalStudents < 0.5
      : true)
  );

  const getStatus = (report) => {
    const ratio = report.actualStudents / report.totalStudents;
    if (ratio >= 0.8) return { label: 'Good', class: 'status-badge green' };
    if (ratio >= 0.5) return { label: 'Warning', class: 'status-badge orange' };
    return { label: 'Poor', class: 'status-badge red' };
  };

  return (
    <div className="card">
      <h2>Monitoring</h2>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Filter by Course"
          value={filters.course}
          onChange={(e) => setFilters({ ...filters, course: e.target.value })}
        />
        <input
          type="text"
          placeholder="Filter by Lecturer"
          value={filters.lecturer}
          onChange={(e) => setFilters({ ...filters, lecturer: e.target.value })}
        />
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="good">Good</option>
          <option value="warning">Warning</option>
          <option value="poor">Poor</option>
        </select>
      </div>

      {/* Reports Table */}
      <table className="table monitoring-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Course</th>
            <th>Class</th>
            <th>Week</th>
            <th>Lecturer</th>
            <th>Attendance</th>
            <th>Status</th>
            <th>Rating</th>
            <th>PRL Feedback</th>
          </tr>
        </thead>
        <tbody>
          {visibleReports.length > 0 ? (
            visibleReports.map((report, idx) => {
              const status = getStatus(report);
              return (
                <tr key={idx}>
                  <td>{report.date}</td>
                  <td>{report.courseName}</td>
                  <td>{report.className}</td>
                  <td>{report.week}</td>
                  <td>{report.lecturerName}</td>
                  <td>{report.actualStudents}/{report.totalStudents}</td>
                  <td><span className={status.class}>{status.label}</span></td>
                  <td>{report.rating !== undefined ? report.rating : '-'}</td>
                  <td>{report.feedback || '-'}</td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="9" style={{ textAlign: 'center', padding: '1rem', color: '#777' }}>
                No reports found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Monitoring;
