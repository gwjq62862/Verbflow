import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  className = '' 
}) => {
  const sizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl'
  };

  return (
    <div className={`flex items-center  font-bold ${sizes[size]} ${className}`}>
      <span className="text-teal-600">Verb</span>
      <span className="text-amber-500">Flow</span>
    </div>
  );
};

export default Logo;