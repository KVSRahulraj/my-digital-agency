import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "font-medium transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 px-6 py-3 rounded-custom";
  
  const variants = {
    primary: "bg-brand-accent text-brand-highlight border border-brand-highlight/20 hover:bg-brand-highlight hover:text-brand-accent hover:shadow-[0_0_20px_rgba(213,175,244,0.3)]",
    secondary: "bg-transparent text-brand-primary hover:text-brand-highlight",
    outline: "bg-transparent border border-brand-primary/30 text-brand-primary hover:border-brand-highlight hover:text-brand-highlight"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};