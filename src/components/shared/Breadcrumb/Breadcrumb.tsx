import { Link } from 'react-router-dom';
import { memo } from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface Props {
  items: BreadcrumbItem[];
}

// ── Component ─────────────────────────────────────────────────────────────────

export const Breadcrumb = memo(({ items }: Props) => (
  <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
    {items.map((item, idx) => {
      const isLast = idx === items.length - 1;
      return (
        <span key={idx} className="flex items-center gap-2">
          {idx > 0 && <span aria-hidden="true" className="text-gray-300 dark:text-gray-600">/</span>}
          {item.to && !isLast ? (
            <Link
              to={item.to}
              className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span
              className={isLast ? 'font-medium text-gray-900 dark:text-gray-100' : undefined}
              aria-current={isLast ? 'page' : undefined}
            >
              {item.label}
            </span>
          )}
        </span>
      );
    })}
  </nav>
));

Breadcrumb.displayName = 'Breadcrumb';
