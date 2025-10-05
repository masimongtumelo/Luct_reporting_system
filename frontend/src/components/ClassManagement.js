import React, { useState, useEffect } from 'react';

const ClassManagement = () => {
  const [classes, setClasses] = useState([]);
  const [name, setName] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('classes');
    if(stored) setClasses(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('classes', JSON.stringify(classes));
  }, [classes]);

  const addClass = () => {
    if(!name) return;
    setClasses([...classes, {id: Date.now(), name}]);
    setName('');
  };

  const removeClass = (id) => {
    setClasses(classes.filter(c=>c.id !== id));
  };

  return (
    <div className="card">
      <h2>Class Management</h2>
      <div className="form-row">
        <input placeholder="Class Name" value={name} onChange={(e)=>setName(e.target.value)} />
        <button className="primary-btn" onClick={addClass}>Add Class</button>
      </div>
      <ul className="list">
        {classes.map(c=>(
          <li key={c.id} className="list-item">
            {c.name} <button className="danger-btn" onClick={()=>removeClass(c.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ClassManagement;
