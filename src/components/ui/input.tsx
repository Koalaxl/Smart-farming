/**
 * Input Component
 * Usage:
 *   <Input type="email" label="Email" placeholder="..." />
 *   <Input type="password" label="Password" error="Required" />
 *   <Input leftIcon={<MailIcon />} placeholder="Search..." />
 */

import React, { useState } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  helperText?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  helperText,
  type = 'text',
  className = '',
  id,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || `input-${Math.random().toString(36).slice(2, 7)}`;
  const isPassword = type === 'password';
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-gray-800">
          {label}
        </label>
      )}
      <div className={[
        'flex items-center',
        'border-[1.5px] rounded-lg bg-white',
        'transition-all duration-150',
        error
          ? 'border-red-400 focus-within:ring-2 focus-within:ring-red-200'
          : 'border-gray-200 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-500/15',
      ].join(' ')}>
        {leftIcon && (
          <span className="pl-3 text-gray-400 flex items-center flex-shrink-0">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          type={resolvedType}
          className={[
            'flex-1 bg-transparent outline-none',
            'px-3 py-2.5 text-sm text-gray-800',
            'placeholder:text-gray-300',
            leftIcon ? 'pl-1.5' : '',
            isPassword ? 'pr-1.5' : '',
            className,
          ].join(' ')}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(v => !v)}
            tabIndex={-1}
            className="px-3 text-gray-400 hover:text-gray-500 transition-colors flex items-center flex-shrink-0"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            )}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
      {helperText && !error && <p className="text-xs text-gray-400">{helperText}</p>}
    </div>
  );
};

export default Input;