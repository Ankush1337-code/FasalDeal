import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2.5 font-semibold rounded-xl transition-all duration-150 whitespace-nowrap box-border max-w-full min-w-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]';

  const sizeStyles = {
    md: 'min-h-[46px] px-5 py-2.5 text-sm sm:text-base',
    lg: 'min-h-[54px] px-7 py-3.5 text-base sm:text-lg',
  }[size];

  const variantStyles = {
    primary:
      'bg-[#22C55E] text-[#05130A] hover:bg-[#16A34A] shadow-sm shadow-[#22C55E]/15',
    secondary:
      'bg-[#171D1A] text-[#F4F7F5] border border-white/12 hover:bg-[#1F2723] hover:border-[#22C55E]/40',
    outline:
      'bg-transparent text-[#F4F7F5] border border-white/20 hover:border-[#22C55E] hover:text-[#22C55E]',
    ghost:
      'bg-transparent text-[#B8C4BC] hover:text-[#F4F7F5] hover:bg-white/5',
    danger:
      'bg-[#2B1414] text-[#FCA5A5] border border-[#EF4444]/30 hover:bg-[#3A1A1A]',
  }[variant];

  return (
    <button
      className={`${base} ${sizeStyles} ${variantStyles} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
