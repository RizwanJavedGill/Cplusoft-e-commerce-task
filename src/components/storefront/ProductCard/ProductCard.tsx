import { Link } from 'react-router-dom';
import type { Product } from '../../../types';
import { useProductCard } from './useProductCard';

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {
  const { isAvailable, minPrice, maxPrice, priceLabel, variantSummary } =
    useProductCard(product);

  return (
    <article className="group">
      <Link
        to={`/products/${product.id}`}
        className="flex flex-col overflow-hidden rounded-2xl glass-card border border-white/60 dark:border-violet-500/10 shadow-md shadow-black/5 hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1.5 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050510]"
        aria-label={`View ${product.title}, ${priceLabel}`}
      >
        {/* Thumbnail */}
        <figure className="relative aspect-square overflow-hidden bg-gray-100/80 dark:bg-gray-800/60 m-0">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center text-gray-300 dark:text-gray-600"
              aria-hidden="true"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          {/* Hover gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

          {!isAvailable && (
            <div
              className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
              aria-label="Out of stock"
            >
              <span className="rounded-full bg-white/90 dark:bg-gray-900/90 px-3 py-1 text-xs font-semibold text-gray-700 dark:text-gray-200 shadow">
                Out of Stock
              </span>
            </div>
          )}
        </figure>

        {/* Info */}
        <div className="flex flex-1 flex-col p-4">
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
              {product.title}
            </h3>
            <span
              className="shrink-0 rounded-full bg-gradient-brand px-2.5 py-0.5 text-[10px] font-semibold text-white"
              aria-label={`Category: ${product.category}`}
            >
              {product.category}
            </span>
          </div>

          <p className="mb-4 flex-1 text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-base font-extrabold text-gradient">{priceLabel}</span>
            {minPrice !== maxPrice && (
              <span className="text-xs text-gray-400 dark:text-gray-500">
                up to ${maxPrice.toFixed(2)}
              </span>
            )}
          </div>

          {variantSummary && (
            <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">{variantSummary}</p>
          )}

          {/* View details CTA */}
          <p className="mt-3 flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200" aria-hidden="true">
            View details
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </p>
        </div>
      </Link>
    </article>
  );
};
