import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'purple' | 'outline' | 'muted';
  className?: string;
  size?: 'sm' | 'md';
}

export default function Badge({
  children,
  variant = 'default',
  className = '',
  size = 'sm',
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center font-medium tracking-wide uppercase transition-colors';
  
  const sizeStyles = {
    sm: 'text-[10px] px-2.5 py-0.5 rounded-full',
    md: 'text-xs px-3 py-1 rounded-full',
  };

  const variantStyles = {
    default: 'bg-zinc-800/80 text-zinc-200 border border-zinc-700/50',
    purple: 'bg-purple-950/50 text-purple-300 border border-purple-800/50 shadow-sm shadow-purple-950/50',
    outline: 'bg-transparent text-zinc-300 border border-zinc-700/80',
    muted: 'bg-zinc-900/60 text-zinc-400 border border-zinc-800',
  };

  return (
    <span className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
}
