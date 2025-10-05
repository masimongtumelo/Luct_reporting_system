import React, { useState } from 'react';

const ReportForm = ({ addReport, user }) => {
  const [formData, setFormData] = useState({
    courseName: '',
    courseCode: '',
    className: '',
    week: '',
    date: '',
    duration: '',
    actualStudents: '',
    totalStudents: '',
    comments: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newReport = {
      ...formData,
      lecturerName: user?.name || 'Unknown Lecturer',
      rating: null,
      feedback: null,
    };

    addReport(newReport);

    // Reset form after submit
    setFormData({
      courseName: '',
      courseCode: '',
      className: '',
      week: '',
      date: '',
      duration: '',
      actualStudents: '',
      totalStudents: '',
      comments: ''
    });
  };

  return (
    <div className="card">
      <h2>Submit Lecture Report</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="courseName"
          placeholder="Course Name"
          value={formData.courseName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="courseCode"
          placeholder="Course Code (e.g. CS101)"
          value={formData.courseCode}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="className"
          placeholder="Class Name"
          value={formData.className}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="week"
          placeholder="Week (e.g. Week 1)"
          value={formData.week}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="duration"
          placeholder="Lecture Duration (e.g. 2h)"
          value={formData.duration}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="actualStudents"
          placeholder="Number of Students Present"
          value={formData.actualStudents}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="totalStudents"
          placeholder="Total Registered Students"
          value={formData.totalStudents}
          onChange={handleChange}
          required
        />

        <textarea
          name="comments"
          placeholder="Student Comments (optional)"
          value={formData.comments}
          onChange={handleChange}
          rows="3"
        />

        <button type="submit" className="submit-btn">Submit Report</button>
      </form>
    </div>
  );
};

export default ReportForm;
