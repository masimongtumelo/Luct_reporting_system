import React from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import Courses from './Courses';
import ReportsList from './ReportsList';
import Monitoring from './Monitoring';
import Rating from './Rating';
import ClassManagement from './ClassManagement';

const PrincipalDashboard = ({ user, onLogout, reports, addRatingToLastReport }) => {
  const location = useLocation();

  const navigation = [
    { path: 'courses', label: 'Courses', component: Courses },
    { path: 'reports', label: 'Reports', component: ReportsList },
    { path: 'monitoring', label: 'Monitoring', component: Monitoring },
    { path: 'rating', label: 'Rating', component: Rating },
    { path: 'classes', label: 'Classes', component: ClassManagement },
  ];

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>LUCT Portal - PRL</h2>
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
          <h1>Principal Lecturer Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Navigate to="courses" />} />
          {navigation.map((item) => (
            <Route 
              key={item.path} 
              path={item.path} 
              element={<item.component user={user} reports={reports} addRatingToLastReport={addRatingToLastReport} />} 
            />
          ))}
        </Routes>
      </div>
    </div>
  );
};

export default PrincipalDashboard;
