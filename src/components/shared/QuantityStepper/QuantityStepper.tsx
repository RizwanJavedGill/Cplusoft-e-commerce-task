import { memo } from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface Props {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  label?: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export const QuantityStepper = memo(({
  value,
  min = 1,
  max = Infinity,
  onChange,
  label = 'Quantity',
  size = 'md',
  disabled = false,
}: Props) => {
  const btnCls = size === 'sm'
    ? 'px-2.5 py-1 text-sm'
    : 'px-3 py-2';

  return (
    <div className="flex items-center gap-3">
      {size === 'md' && (
        <span
          id="qty-label"
          className="text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </span>
      )}
      <div
        className="flex items-center rounded-lg border border-gray-300 dark:border-gray-600"
        role="group"
        aria-label={label}
      >
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={disabled || value <= min}
          className={`${btnCls} text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 disabled:opacity-40 transition-colors active:scale-90`}
        >
          −
        </button>
        <span
          aria-live="polite"
          aria-atomic="true"
          className={`${size === 'sm' ? 'min-w-[2rem]' : 'min-w-[2.5rem]'} text-center text-sm font-medium text-gray-900 dark:text-gray-100`}
        >
          {value}
        </span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={disabled || value >= max}
          className={`${btnCls} text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 disabled:opacity-40 transition-colors active:scale-90`}
        >
          +
        </button>
      </div>
    </div>
  );
});

QuantityStepper.displayName = 'QuantityStepper';
