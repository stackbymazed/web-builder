import React from 'react';

export const Logo = ({ size = 32, className = "" }: { size?: number, className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div 
        className="bg-primary flex items-center justify-center rounded-xl shadow-lg shadow-primary/20"
        style={{ width: size, height: size }}
      >
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="white" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          style={{ width: size * 0.6, height: size * 0.6 }}
        >
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      </div>
      <span className="font-bold tracking-tight text-xl font-heading bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
        Zenith<span className="text-primary">AI</span>
      </span>
    </div>
  );
};
