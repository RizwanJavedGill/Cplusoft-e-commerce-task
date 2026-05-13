import { memo } from 'react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface Props {
  src?: string;
  alt?: string;
  className?: string;
  /** Size of the fallback placeholder icon */
  placeholderSize?: 'sm' | 'md' | 'lg';
}

// ── Sub-component ─────────────────────────────────────────────────────────────

const PlaceholderIcon = memo(({ size }: { size: 'sm' | 'md' | 'lg' }) => {
  const cls = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-24 w-24' : 'h-16 w-16';
  return (
    <div
      className="flex h-full w-full items-center justify-center text-gray-300 dark:text-gray-600"
      aria-hidden="true"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    </div>
  );
});

PlaceholderIcon.displayName = 'PlaceholderIcon';

// ── Component ─────────────────────────────────────────────────────────────────

export const ProductImage = memo(({
  src,
  alt = '',
  className = 'h-full w-full object-cover',
  placeholderSize = 'md',
}: Props) => {
  if (!src) return <PlaceholderIcon size={placeholderSize} />;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={(e) => {
        // Swap to placeholder on broken URL
        (e.currentTarget as HTMLImageElement).style.display = 'none';
        e.currentTarget.parentElement?.classList.add('product-image-error');
      }}
    />
  );
});

ProductImage.displayName = 'ProductImage';
