import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ReactNode } from 'react';

interface ActionButtonProps {
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  variant?: 'gold' | 'light' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  className?: string;
  children: ReactNode;
}

export function ActionButton({
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'light',
  size = 'md',
  showArrow = true,
  className = '',
  children,
}: ActionButtonProps) {
  const variantStyles = {
    light:
      'bg-white text-[#05070B] hover:bg-slate-100 hover:shadow-[0_0_24px_rgba(96,165,250,0.28)] focus-visible:ring-sky-400 border border-white/80 font-semibold',
    gold: 'bg-white text-[#05070B] hover:bg-slate-100 hover:shadow-[0_0_24px_rgba(96,165,250,0.28)] focus-visible:ring-sky-400 border border-white/80 font-semibold',
    ghost:
      'bg-white/[0.04] backdrop-blur-md text-[#F4F6FA] border border-white/20 hover:border-sky-400/60 hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(96,165,250,0.16)] focus-visible:ring-sky-400 font-medium',
    dark: 'bg-[#0B0F17] text-[#F4F6FA] border border-white/15 hover:border-sky-400/50 hover:bg-[#111826] focus-visible:ring-sky-400 font-semibold',
  }[variant];

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-2',
    md: 'text-sm px-5 py-2.5 gap-3',
    lg: 'text-sm sm:text-base px-6 py-3 gap-3.5',
  }[size];

  const arrowBg =
    variant === 'light' || variant === 'gold'
      ? 'bg-[#05070B]/10 text-[#05070B]'
      : 'bg-white/10 text-sky-300 group-hover:bg-white group-hover:text-[#05070B]';

  const baseClass = `group inline-flex items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070B] disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles} ${sizeStyles} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span
          className={`inline-flex items-center justify-center w-5 h-5 rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${arrowBg}`}
          aria-hidden="true"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClass}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClass}>
      {content}
    </button>
  );
}
