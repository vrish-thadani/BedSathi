import React from 'react';

const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden border border-gray-200/80 ${className}`}>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export default Card;


