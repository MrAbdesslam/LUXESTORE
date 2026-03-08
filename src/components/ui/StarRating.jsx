import React from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating, count }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            className={star <= Math.round(rating) ? "fill-accent text-accent" : "text-gray-300"}
          />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-muted">({count} reviews)</span>
      )}
    </div>
  );
};

export default StarRating;
