import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'google' | 'facebook' | 'outline';
  fullWidth?: boolean;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]',
    secondary: 'bg-secondary text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]',
    google: 'bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 active:scale-[0.98]',
    facebook: 'bg-[#1877F2] text-white hover:bg-[#166FE5] active:scale-[0.98]',
    outline: 'border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 active:scale-[0.98]',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Đang xử lý...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 focus:border-primary focus:outline-none transition-all ${className}`}
        {...props}
      />
    </div>
  );
};

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'info', onClose }) => {
  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  };

  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 ${colors[type]} text-white px-6 py-3 rounded-xl shadow-lg z-50 animate-bounce`}>
      {message}
    </div>
  );
};

interface SavyoLogoProps {
  className?: string;
}

export const SavyoLogo: React.FC<SavyoLogoProps> = ({ className = '' }) => {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor: '#1E88E5', stopOpacity: 1}} />
          <stop offset="100%" style={{stopColor: '#1565C0', stopOpacity: 1}} />
        </linearGradient>
      </defs>
      
      {/* Dollar coin shape */}
      <circle cx="100" cy="100" r="85" fill="url(#grad1)" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="white" strokeWidth="4" />
      
      {/* S symbol */}
      <path d="M 100 60 C 85 60, 75 70, 75 82 C 75 94, 85 100, 100 105 C 115 110, 125 116, 125 128 C 125 140, 115 150, 100 150" 
            stroke="white" strokeWidth="12" fill="none" strokeLinecap="round" />
      
      {/* Vertical line through S */}
      <line x1="100" y1="50" x2="100" y2="70" stroke="white" strokeWidth="8" strokeLinecap="round" />
      <line x1="100" y1="140" x2="100" y2="160" stroke="white" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
};