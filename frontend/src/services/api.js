// src/services/api.js
const API_BASE = 'http://localhost:5000/api';

// Generic API call with authentication
export const apiCall = async (endpoint, options = {}) => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Add user ID to headers for authenticated requests
  if (user && user.id) {
    headers['user-id'] = user.id;
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.msg || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API call error:', error);
    throw error;
  }
};

// Specific API methods
export const authAPI = {
  login: (email, password) => 
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    }),

  register: (userData) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    })
};

export const reportsAPI = {
  getAll: () => apiCall('/reports'),
  getById: (id) => apiCall(`/reports/${id}`),
  create: (reportData) => 
    apiCall('/reports', {
      method: 'POST',
      body: JSON.stringify(reportData)
    }),
  update: (id, updateData) =>
    apiCall(`/reports/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updateData)
    })
};

export const coursesAPI = {
  getAll: () => apiCall('/courses'),
  create: (courseData) =>
    apiCall('/courses', {
      method: 'POST',
      body: JSON.stringify(courseData)
    })
};

export const dashboardAPI = {
  getStats: () => apiCall('/dashboard')
};