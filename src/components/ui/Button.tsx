import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  children: ReactNode;
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[rgba(59,130,246,0.35)]';
  const variants = {
    primary: 'bg-[color:var(--accent)] text-white hover:bg-[color:var(--accent2)]',
    secondary: 'bg-panel text-body hover:bg-surface',
    ghost: 'bg-transparent text-body hover:bg-panel',
    danger: 'bg-red-500 text-white hover:bg-red-400',
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

