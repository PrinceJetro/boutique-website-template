import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const Rating = ({ value, reviews }) => {
  // value: number (e.g. 4.5), reviews: number or array
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) {
      stars.push(<FaStar key={i} color="#FFD700" />);
    } else if (value >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} color="#FFD700" />);
    } else {
      stars.push(<FaRegStar key={i} color="#FFD700" />);
    }
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
      {stars}
      <span style={{ marginLeft: 6, fontSize: '0.9em', color: '#888' }}>
        {reviews ? `(${Array.isArray(reviews) ? reviews.length : reviews} reviews)` : null}
      </span>
    </div>
  );
};

export default Rating;
