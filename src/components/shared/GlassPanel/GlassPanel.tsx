import { memo } from 'react';
import clsx from 'clsx';

// ── Types ─────────────────────────────────────────────────────────────────────

interface Props {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

// ── Component ─────────────────────────────────────────────────────────────────

export const GlassPanel = memo(({ children, className, as: Tag = 'div' }: Props) => (
  <Tag
    className={clsx(
      'rounded-2xl glass-card border border-white/60 dark:border-violet-500/10 shadow-md shadow-black/5 p-6',
      className
    )}
  >
    {children}
  </Tag>
));

GlassPanel.displayName = 'GlassPanel';
