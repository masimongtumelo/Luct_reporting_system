import React, { useState } from 'react';

const ReportsList = ({ reports = [], user, addFeedback }) => {
  const [feedbacks, setFeedbacks] = useState({});

  const handleChange = (reportId, value) => {
    setFeedbacks({ ...feedbacks, [reportId]: value });
  };

  const handleSubmit = (reportId) => {
    const feedback = feedbacks[reportId];
    if (!feedback) return alert('Enter feedback before submitting!');
    addFeedback(reportId, feedback);
    alert('Feedback added successfully!');
    setFeedbacks({ ...feedbacks, [reportId]: '' });
  };

  // Filter reports based on user type
  const visibleReports = user.role === 'lecturer' 
    ? reports.filter(r => r.lecturerName === user.name) 
    : reports; // PRL sees all

  return (
    <div className="card">
      <h2>Lecture Reports</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Course</th>
            <th>Class</th>
            <th>Lecturer</th>
            <th>Attendance</th>
            <th>Feedback</th>
          </tr>
        </thead>
        <tbody>
          {visibleReports.map((report, idx) => (
            <tr key={idx}>
              <td>{report.date}</td>
              <td>{report.courseName}</td>
              <td>{report.className}</td>
              <td>{report.lecturerName}</td>
              <td>{report.actualStudents}/{report.totalStudents}</td>
              <td>
                {user.role === 'prl' ? (
                  <>
                    <input 
                      type="text" 
                      placeholder="Add feedback" 
                      value={feedbacks[idx] || ''} 
                      onChange={(e)=>handleChange(idx, e.target.value)} 
                    />
                    <button className="submit-btn" onClick={()=>handleSubmit(idx)}>Submit</button>
                  </>
                ) : (
                  report.feedback || '-'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReportsList;
