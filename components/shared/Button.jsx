import React from 'react';

const Button = ({ children, className = '', variant = 'primary', ...props }) => {
  const baseClasses = 'px-4 py-2 rounded-lg font-semibold text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md';

  const variantClasses = {
    primary: 'bg-primary hover:bg-blue-700 focus:ring-primary',
    secondary: 'bg-secondary hover:bg-teal-700 focus:ring-secondary',
    danger: 'bg-alert hover:bg-red-700 focus:ring-alert',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;


