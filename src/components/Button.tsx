import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '',
  onClick,
  type = 'button'
}) => {
  const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-gray-800',
    secondary: 'bg-secondary text-primary hover:bg-gray-200',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
  };

  return (
    <button 
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
