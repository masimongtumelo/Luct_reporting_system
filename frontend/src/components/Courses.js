import React from 'react';

const Courses = ({ reports }) => {
  // Group courses and lectures under PRL's stream
  const coursesMap = {};
  reports.forEach(r => {
    if (!coursesMap[r.courseName]) coursesMap[r.courseName] = [];
    coursesMap[r.courseName].push(r);
  });

  return (
    <div className="card">
      <h2>Courses & Lectures</h2>
      {Object.keys(coursesMap).map(course => (
        <div key={course} className="course-card">
          <h3>{course}</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Lecture Date</th>
                <th>Class</th>
                <th>Attendance</th>
                <th>Lecturer</th>
              </tr>
            </thead>
            <tbody>
              {coursesMap[course].map((lecture, idx) => (
                <tr key={idx}>
                  <td>{lecture.date}</td>
                  <td>{lecture.className}</td>
                  <td>{lecture.actualStudents}/{lecture.totalStudents}</td>
                  <td>{lecture.lecturerName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};

export default Courses;
