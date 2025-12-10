import { type ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'dark' | 'accent';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-gravix-gray-100 text-gravix-steel',
    dark: 'bg-gravix-slate text-gravix-white',
    accent: 'bg-gravix-red/10 text-gravix-red',
  };

  return (
    <span
      className={`
        inline-flex items-center px-3 py-1
        text-xs font-semibold uppercase tracking-wider
        rounded-sm
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
