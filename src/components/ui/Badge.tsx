import { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  const styles = {
    default: 'bg-panel text-body border border-panel',
    success: 'bg-emerald-500/15 text-emerald-700 border border-emerald-500/20',
    warning: 'bg-amber-500/15 text-amber-800 border border-amber-500/20',
    danger: 'bg-red-500/15 text-red-700 border border-red-500/20',
    info: 'bg-cyan-500/12 text-cyan-700 border border-cyan-500/20',
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] ${styles[variant]} ${className}`}>{children}</span>;
}

