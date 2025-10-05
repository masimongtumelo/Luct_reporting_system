import React, { useState } from 'react';

const Rating = ({ addRatingToLastReport }) => {
  const [rating, setRating] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating || rating < 0 || rating > 5) {
      alert('Please enter a rating between 0 and 5');
      return;
    }
    addRatingToLastReport(Number(rating), feedback);
    alert('Rating submitted successfully!');
    setRating('');
    setFeedback('');
  };

  return (
    <div className="card">
      <h2>Rate Last Lecture</h2>
      <form onSubmit={handleSubmit} className="rating-form">
        <input 
          type="number" 
          placeholder="Rating (0-5)" 
          value={rating} 
          onChange={(e) => setRating(e.target.value)} 
          min="0" 
          max="5" 
          step="0.1"
          required 
        />
        <textarea 
          placeholder="Feedback / Comments" 
          value={feedback} 
          onChange={(e) => setFeedback(e.target.value)} 
        />
        <button type="submit" className="submit-btn">Submit Rating</button>
      </form>
    </div>
  );
};

export default Rating;
