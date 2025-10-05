import React from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import Courses from './Courses';
import ReportsList from './ReportsList';
import Monitoring from './Monitoring';
import ClassManagement from './ClassManagement';
import Lectures from './Lectures';
import Rating from './Rating';

const ProgramLeaderDashboard = ({ user, onLogout, reports, addRatingToLastReport }) => {
  const location = useLocation();

  const navigation = [
    { path: 'courses', label: 'Courses', component: Courses },
    { path: 'reports', label: 'Reports', component: ReportsList },
    { path: 'monitoring', label: 'Monitoring', component: Monitoring },
    { path: 'classes', label: 'Classes', component: ClassManagement },
    { path: 'lectures', label: 'Lectures', component: Lectures },
    { path: 'rating', label: 'Rating', component: Rating },
  ];

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>LUCT Portal - Program Leader</h2>
        <nav>
          <ul>
            {navigation.map(item => (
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
          <h1>Program Leader Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Navigate to="courses" />} />
          {navigation.map(item => (
            <Route 
              key={item.path} 
              path={item.path} 
              element={
                <item.component 
                  user={user} 
                  reports={reports} 
                  addRatingToLastReport={addRatingToLastReport} 
                />} 
            />
          ))}
        </Routes>
      </div>
    </div>
  );
};

export default ProgramLeaderDashboard;
