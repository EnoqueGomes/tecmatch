import clsx from 'clsx';
import { forwardRef, type ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'light' | 'outlineLight' | 'dark';
type Size = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-signal text-ink hover:bg-signal-dark disabled:bg-signal/50',
  secondary: 'border-2 border-ink text-ink hover:bg-ink hover:text-paper disabled:opacity-50',
  ghost: 'text-ink hover:bg-ink/5 disabled:opacity-50',
  danger: 'border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-paper disabled:opacity-50',
  // Para fundos escuros (azul-marinho) e coloridos (laranja).
  light: 'bg-white text-ink hover:bg-paper disabled:opacity-50',
  dark: 'bg-ink text-white hover:bg-blueprint disabled:opacity-50',
  outlineLight: 'border-2 border-paper/50 text-paper hover:bg-paper hover:text-ink disabled:opacity-50',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[15px]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', isLoading, className, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={clsx(
          'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors',
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      >
        {isLoading ? 'Enviando...' : children}
      </button>
    );
  },
);
Button.displayName = 'Button';
