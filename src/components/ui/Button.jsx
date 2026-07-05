import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-civic-600 text-white hover:bg-civic-700 shadow-sm hover:shadow-md active:scale-[0.97]',
  secondary:
    'bg-white text-civic-700 border border-civic-200 hover:bg-civic-50 dark:bg-gray-800 dark:text-civic-300 dark:border-gray-700 dark:hover:bg-gray-700 active:scale-[0.97]',
  ghost:
    'text-gray-600 hover:text-civic-600 hover:bg-civic-50 dark:text-gray-400 dark:hover:text-civic-300 dark:hover:bg-gray-800',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  ...props
}) {
  const base = [
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 cursor-pointer select-none',
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    disabled && 'opacity-50 pointer-events-none',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={base} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={base} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={base} onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
