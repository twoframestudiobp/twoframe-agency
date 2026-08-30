import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-center select-none active:scale-[0.98]';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-2 rounded-md gap-1.5',
    md: 'text-sm px-5 py-2.5 rounded-lg gap-2',
    lg: 'text-base px-7 py-3.5 rounded-lg gap-2.5 font-semibold',
  };

  const variantStyles = {
    primary:
      'bg-zinc-100 text-zinc-950 hover:bg-white hover:shadow-lg hover:shadow-white/10 active:bg-zinc-200 font-semibold',
    secondary:
      'bg-zinc-900/90 text-zinc-100 border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700 active:bg-zinc-950',
    purple:
      'bg-purple-600 text-white hover:bg-purple-500 hover:shadow-lg hover:shadow-purple-600/25 border border-purple-500/30 font-semibold',
    outline:
      'bg-transparent text-zinc-200 border border-zinc-700/80 hover:border-zinc-400 hover:bg-white/5 active:bg-white/10',
    ghost:
      'bg-transparent text-zinc-300 hover:text-white hover:bg-white/5',
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedStyles}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {children}
    </button>
  );
}
