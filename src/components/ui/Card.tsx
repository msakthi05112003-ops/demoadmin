import { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '', ...props }: CardProps) {
  return (
    <div className={`rounded-3xl border border-panel bg-card p-5 shadow-card ${className}`} {...props}>
      {children}
    </div>
  );
}
