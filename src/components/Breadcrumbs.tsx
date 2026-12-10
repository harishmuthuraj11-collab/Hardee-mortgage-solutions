import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface Crumb {
  name: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
  theme?: 'dark' | 'light';
}

export function Breadcrumbs({ items, theme = 'dark' }: BreadcrumbsProps) {
  const mutedText = theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-neutral-600 hover:text-obsidian';
  const activeText = theme === 'dark' ? 'text-sky-300' : 'text-obsidian font-semibold';
  const sepColor = theme === 'dark' ? 'text-slate-600' : 'text-neutral-400';

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs tracking-wide">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.name}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className={`w-3.5 h-3.5 ${sepColor}`} aria-hidden="true" />}
              {isLast || !item.path ? (
                <span className={activeText} aria-current={isLast ? 'page' : undefined}>
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className={`transition-colors ${mutedText}`}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
