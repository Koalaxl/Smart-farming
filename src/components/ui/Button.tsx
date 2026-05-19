/**
 * Button Component
 * Variants: primary | secondary | outline | ghost | danger
 * Sizes: sm | md | lg
 *
 * Usage:
 *   <Button variant="primary" size="md">Submit</Button>
 *   <Button variant="outline" fullWidth>Cancel</Button>
 */

import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClass: Record<ButtonVariant, string> = {
  primary:   'bg-green-600 border-green-600 text-white hover:bg-green-700 hover:shadow-md active:bg-green-800',
  secondary: 'bg-green-100 border-green-100 text-green-700 hover:bg-green-200',
  outline:   'bg-transparent border-gray-200 text-gray-800 hover:bg-gray-50 hover:border-gray-400',
  ghost:     'bg-transparent border-transparent text-green-600 hover:bg-green-50',
  danger:    'bg-red-50 border-red-500 text-red-500 hover:bg-red-500 hover:text-white',
};

const sizeClass: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-md',
  md: 'px-5 py-2.5 text-sm rounded-lg',
  lg: 'px-6 py-3.5 text-sm rounded-xl',
};

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled,
  ...rest
}) => {
  return (
    <button
      className={[
        'inline-flex items-center justify-center gap-2',
        'border-[1.5px] font-semibold',
        'transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/40',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantClass[variant],
        sizeClass[size],
        fullWidth ? 'w-full' : '',
        loading ? 'pointer-events-none' : '',
        className,
      ].join(' ')}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      )}
      {!loading && leftIcon && <span className="flex items-center">{leftIcon}</span>}
      <span className="leading-none">{children}</span>
      {!loading && rightIcon && <span className="flex items-center">{rightIcon}</span>}
    </button>
  );
};

export default Button;