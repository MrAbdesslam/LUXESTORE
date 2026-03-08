import React from 'react';

const Badge = ({ children, variant = 'new', className }) => {
  const variants = {
    new: 'bg-accent text-white',
    sale: 'bg-red-600 text-white',
    soldout: 'bg-gray-400 text-white',
  };

  return (
    <span className={`inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
