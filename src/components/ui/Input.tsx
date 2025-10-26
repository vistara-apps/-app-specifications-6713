import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'text' | 'number';
}

export function Input({ 
  variant = 'text', 
  className = '', 
  ...props 
}: InputProps) {
  const baseStyles = 'w-full px-3 py-2 bg-bg border border-surface rounded-md text-text placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all duration-200';

  return (
    <input
      type={variant}
      className={`${baseStyles} ${className}`}
      {...props}
    />
  );
}