import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-gravix-red text-gravix-white hover:bg-gravix-red-hover border-transparent',
  secondary:
    'bg-gravix-slate text-gravix-white hover:bg-gravix-charcoal border-transparent',
  outline:
    'bg-transparent text-gravix-white border-gravix-gray-400 hover:border-gravix-white hover:text-gravix-white',
  ghost:
    'bg-transparent text-gravix-slate hover:bg-gravix-gray-100 border-transparent',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  onClick,
  disabled,
  type = 'button',
}: ButtonProps) {
  return (
    <motion.button
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.2 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center
        font-semibold rounded-sm
        border-2 transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-gravix-red focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
