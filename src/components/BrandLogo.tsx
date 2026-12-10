interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Displays the authoritative Hardee Mortgage Solutions logo verbatim inside a clean,
 * padded light panel so its light background integrates harmoniously on dark surfaces.
 */
export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const sizeClasses = {
    sm: 'h-8 px-2 py-1 rounded-md',
    md: 'h-10 px-2.5 py-1 rounded-lg',
    lg: 'h-12 px-3 py-1.5 rounded-lg',
  }[size];

  return (
    <span
      className={`inline-flex items-center justify-center bg-[#F7F7F7] border border-white/20 shadow-sm shrink-0 ${sizeClasses} ${className}`}
    >
      <img
        src="/images/hardee-logo.jpeg"
        alt="Hardee Mortgage Solutions logo"
        className="h-full w-auto object-contain block select-none"
        draggable={false}
      />
    </span>
  );
}
