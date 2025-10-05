import React from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import ClassManagement from './ClassManagement';
import ReportForm from './ReportForm';
import ReportsList from './ReportsList';
import Monitoring from './Monitoring';
import Rating from './Rating';
import DashboardOverview from './DashboardOverview';

const Dashboard = ({ user, onLogout, reports, addReport, addFeedback }) => {
  const location = useLocation();

  const navigation = [
    { path: 'overview', label: 'Overview', component: DashboardOverview },
    { path: 'classes', label: 'Classes', component: ClassManagement },
    { path: 'reports', label: 'Reports', component: ReportsList },
    { path: 'new-report', label: 'New Report', component: ReportForm },
    { path: 'monitoring', label: 'Monitoring', component: Monitoring },
    { path: 'rating', label: 'Rating', component: Rating },
  ];

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>LUCT Portal</h2>
        <nav>
          <ul>
            {navigation.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={location.pathname.includes(item.path) ? 'active' : ''}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="main-content">
        <div className="header">
          <h1>Lecturer Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button onClick={onLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Navigate to="overview" />} />
          {navigation.map((item) => (
            <Route
              key={item.path}
              path={item.path}
              element={
                <item.component
                  user={user}
                  reports={reports}
                  addReport={addReport}
                  addFeedback={addFeedback}
                />
              }
            />
          ))}
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
