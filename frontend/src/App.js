import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Authentication
import Login from './components/Login';
import Register from './components/Register';

// Dashboards
import Dashboard from './components/Dashboard';
import StudentDashboard from './components/StudentDashboard';
import PrincipalDashboard from './components/PrincipalDashboard';
import ProgramLeaderDashboard from './components/ProgramLeaderDashboard';

function App() {
  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on app start
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      fetchUserData(userData);
    }
    setLoading(false);
  }, []);

  // Fetch user-specific data from API
  const fetchUserData = async (userData) => {
    try {
      const headers = {
        'Content-Type': 'application/json',
        'user-id': userData.id
      };

      // Fetch reports
      const reportsResponse = await fetch('http://localhost:5000/api/reports', {
        headers: headers
      });
      const reportsData = await reportsResponse.json();
      if (reportsData.success) {
        setReports(reportsData.reports);
      }

      // Fetch courses
      const coursesResponse = await fetch('http://localhost:5000/api/courses', {
        headers: headers
      });
      const coursesData = await coursesResponse.json();
      if (coursesData.success) {
        setCourses(coursesData.courses);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  // Login handler
  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    fetchUserData(loggedInUser);
  };

  // Logout handler
  const handleLogout = () => {
    setUser(null);
    setReports([]);
    setCourses([]);
    localStorage.removeItem('user');
  };

  // Add a new report
  const addReport = async (reportData) => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const response = await fetch('http://localhost:5000/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'user-id': user.id
        },
        body: JSON.stringify(reportData)
      });

      const data = await response.json();
      if (data.success) {
        // Refresh reports
        fetchUserData(user);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error adding report:', error);
      return false;
    }
  };

  // Add feedback to report
  const addFeedback = async (reportId, feedback, rating) => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const response = await fetch(`http://localhost:5000/api/reports/${reportId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'user-id': user.id
        },
        body: JSON.stringify({ feedback, rating })
      });

      const data = await response.json();
      if (data.success) {
        // Refresh reports
        fetchUserData(user);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error adding feedback:', error);
      return false;
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route 
          path="/login" 
          element={
            user ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/register" 
          element={
            user ? <Navigate to="/dashboard" /> : <Register onRegister={handleLogin} />
          } 
        />

        {/* Protected routes */}
        {user ? (
          <>
            {/* Lecturer Dashboard */}
            {user.role === 'lecturer' && (
              <Route 
                path="/*" 
                element={
                  <Dashboard 
                    user={user} 
                    onLogout={handleLogout} 
                    reports={reports}
                    courses={courses}
                    addReport={addReport}
                    addFeedback={addFeedback}
                  />
                }
              />
            )}

            {/* Student Dashboard */}
            {user.role === 'student' && (
              <Route 
                path="/*" 
                element={
                  <StudentDashboard 
                    user={user} 
                    onLogout={handleLogout} 
                    reports={reports}
                    courses={courses}
                  />
                }
              />
            )}

            {/* PRL Dashboard */}
            {user.role === 'prl' && (
              <Route 
                path="/*" 
                element={
                  <PrincipalDashboard 
                    user={user} 
                    onLogout={handleLogout} 
                    reports={reports}
                    courses={courses}
                    addFeedback={addFeedback}
                  />
                }
              />
            )}

            {/* PL Dashboard */}
            {user.role === 'pl' && (
              <Route 
                path="/*" 
                element={
                  <ProgramLeaderDashboard 
                    user={user} 
                    onLogout={handleLogout} 
                    reports={reports}
                    courses={courses}
                    addFeedback={addFeedback}
                  />
                }
              />
            )}

            {/* Redirect to dashboard if accessing root */}
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </>
        ) : (
          // Redirect to login if not authenticated
          <Route path="*" element={<Navigate to="/login" />} />
        )}
      </Routes>
    </Router>
  );
}

export default App;