import React, { useState } from 'react';

const Lectures = () => {
  const [lectures, setLectures] = useState([]);
  const [lectureName, setLectureName] = useState('');
  const [module, setModule] = useState('');

  const addLecture = () => {
    if (!lectureName || !module) return alert('Enter all fields!');
    setLectures([...lectures, { lectureName, module }]);
    setLectureName('');
    setModule('');
  };

  return (
    <div className="card">
      <h2>Lectures</h2>
      <div style={{ marginBottom: '1rem' }}>
        <input 
          type="text" 
          placeholder="Lecture Name" 
          value={lectureName} 
          onChange={(e)=>setLectureName(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="Module" 
          value={module} 
          onChange={(e)=>setModule(e.target.value)} 
        />
        <button className="submit-btn" onClick={addLecture}>Add Lecture</button>
      </div>

      {lectures.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>Lecture Name</th>
              <th>Module</th>
            </tr>
          </thead>
          <tbody>
            {lectures.map((l, idx) => (
              <tr key={idx}>
                <td>{l.lectureName}</td>
                <td>{l.module}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Lectures;
