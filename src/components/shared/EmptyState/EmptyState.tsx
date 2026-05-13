import { memo } from 'react';
import { Link } from 'react-router-dom';

// ── Types ─────────────────────────────────────────────────────────────────────

interface Action {
  label: string;
  to?: string;
  onClick?: () => void;
}

interface Props {
  icon: React.ReactNode;
  title: string;
  description?: string;
  action?: Action;
}

// ── Shared CTA class ──────────────────────────────────────────────────────────

const ctaCls =
  'mt-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-5 py-2 text-sm font-semibold text-white shadow-md shadow-violet-500/25 transition-all hover:scale-105 active:scale-95';

// ── Component ─────────────────────────────────────────────────────────────────

export const EmptyState = memo(({ icon, title, description, action }: Props) => (
  <section
    aria-label={title}
    className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 py-24 text-center px-6"
  >
    <div
      className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl glass border border-white/60 dark:border-violet-500/15 text-gray-300 dark:text-gray-600"
      aria-hidden="true"
    >
      {icon}
    </div>

    <p className="font-medium text-gray-600 dark:text-gray-300">{title}</p>

    {description && (
      <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">{description}</p>
    )}

    {action && (
      action.to ? (
        <Link to={action.to} className={ctaCls}>
          {action.label}
        </Link>
      ) : (
        <button type="button" onClick={action.onClick} className={ctaCls}>
          {action.label}
        </button>
      )
    )}
  </section>
));

EmptyState.displayName = 'EmptyState';
