
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'gold' | 'glass';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  ...props 
}) => {
  // Reduzido o padding de py-4 para py-2.5 e px-8 para px-6
  const baseStyles = "relative px-6 py-2.5 rounded-xl font-black transition-all duration-500 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden text-xs uppercase tracking-[0.12em] active:scale-95";
  
  const variants = {
    primary: "bg-[#0038A8] text-white hover:bg-blue-600 shadow-[0_8px_20px_-8px_rgba(0,56,168,0.4)] hover:shadow-[0_15px_30px_-8px_rgba(0,56,168,0.5)] border-b-2 border-blue-900",
    gold: "bg-gradient-to-r from-[#FFD700] via-[#F4D03F] to-[#FFD700] text-[#0038A8] hover:brightness-110 shadow-[0_8px_20px_-8px_rgba(255,215,0,0.3)] hover:shadow-[0_15px_30px_-8px_rgba(255,215,0,0.4)] border-b-2 border-[#ccac00]",
    secondary: "bg-slate-800 text-white hover:bg-slate-700 shadow-md",
    outline: "border-2 border-white/10 text-white hover:border-[#FFD700] hover:text-[#FFD700] bg-white/5 backdrop-blur-md",
    glass: "bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 shadow-2xl",
    danger: "bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-900/20"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      <span className="relative z-10 flex items-center gap-2">
        {isLoading ? "Processando..." : children}
      </span>
      {(variant === 'primary' || variant === 'gold') && (
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite] pointer-events-none"></div>
      )}
    </button>
  );
};
