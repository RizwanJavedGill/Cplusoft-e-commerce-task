import { Link } from 'react-router-dom';
import { LoadingSpinner, EmptyState, QuantityStepper, GlassPanel, Button, ProductImage } from '@components';
import { formatOptions } from '@utils';
import { useCartPage } from './useCartPage';

// ── Cart item row ─────────────────────────────────────────────────────────────

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);

// ── Page ──────────────────────────────────────────────────────────────────────

export const CartPage = () => {
  const { enriched, subtotal, totalQty, isLoading, clearing, handleRemove, handleUpdateQty, handleClear } = useCartPage();

  if (isLoading) return <LoadingSpinner className="mt-20" size="lg" />;

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 animate-page">
      <h1 className="mb-1 text-2xl font-extrabold text-gradient">Shopping Cart</h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400" aria-live="polite">
        {totalQty} item{totalQty !== 1 ? 's' : ''} in cart
      </p>

      {enriched.length === 0 ? (
        <EmptyState
          icon={<CartIcon />}
          title="Your cart is empty"
          description="Discover products and add them to your cart."
          action={{ label: 'Continue Shopping', to: '/' }}
        />
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Items */}
          <section aria-label="Cart items" className="lg:col-span-2 space-y-4">
            {enriched.map(({ cartItem, product, variant, effectivePrice, totalPrice }) => {
              const maxStock = variant ? variant.stock : Infinity;
              return (
                <GlassPanel key={cartItem.id} as="article" className="flex gap-4 !p-4">
                  {/* Image */}
                  <Link to={`/products/${product.id}`} className="shrink-0 h-20 w-20 rounded-xl overflow-hidden border border-white/50 dark:border-gray-700" tabIndex={-1} aria-hidden="true">
                    <ProductImage src={product.images[0]} alt="" placeholderSize="sm" className="h-full w-full object-cover" />
                  </Link>

                  {/* Details */}
                  <div className="flex flex-1 flex-col gap-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          to={`/products/${product.id}`}
                          className="text-sm font-semibold text-gray-900 dark:text-gray-100 hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
                        >
                          {product.title}
                        </Link>
                        {variant && (
                          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{formatOptions(variant.options)}</p>
                        )}
                        {variant && (
                          <p className="text-xs text-gray-400 dark:text-gray-500">SKU: {variant.sku}</p>
                        )}
                      </div>
                      <button
                        onClick={() => handleRemove(cartItem.id, product.title)}
                        aria-label={`Remove ${product.title} from cart`}
                        className="shrink-0 rounded-md p-1 text-gray-300 dark:text-gray-600 hover:text-red-500 dark:hover:text-red-400 transition-colors active:scale-90"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      <QuantityStepper
                        size="sm"
                        value={cartItem.quantity}
                        min={1}
                        max={maxStock === Infinity ? undefined : maxStock}
                        label={`Quantity for ${product.title}`}
                        onChange={(qty) => handleUpdateQty(cartItem.id, qty, maxStock === Infinity ? 9999 : maxStock, product.title)}
                      />
                      <div className="text-right">
                        <p className="text-sm font-bold text-gray-900 dark:text-gray-100">${totalPrice.toFixed(2)}</p>
                        {cartItem.quantity > 1 && (
                          <p className="text-xs text-gray-400 dark:text-gray-500">${effectivePrice.toFixed(2)} each</p>
                        )}
                      </div>
                    </div>
                  </div>
                </GlassPanel>
              );
            })}

            <div className="text-right">
              <Button variant="ghost" size="sm" onClick={handleClear} loading={clearing}>
                {clearing ? 'Clearing…' : 'Clear cart'}
              </Button>
            </div>
          </section>

          {/* Order summary */}
          <GlassPanel as="aside" aria-label="Order summary" className="h-fit">
            <h2 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">Order Summary</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <dt>Subtotal ({totalQty} items)</dt>
                <dd>${subtotal.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <dt>Shipping</dt>
                <dd className="text-green-600 dark:text-green-400 font-medium">Free</dd>
              </div>
              <div className="border-t border-white/30 dark:border-gray-700 pt-3 flex justify-between font-bold text-gray-900 dark:text-gray-100">
                <dt>Total</dt>
                <dd className="text-gradient">${subtotal.toFixed(2)}</dd>
              </div>
            </dl>

            <Button fullWidth size="lg" className="mt-6" aria-label="Proceed to checkout">
              Proceed to Checkout
            </Button>

            <Link
              to="/"
              className="mt-3 block text-center text-sm text-gray-500 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
            >
              ← Continue Shopping
            </Link>
          </GlassPanel>
        </div>
      )}
    </main>
  );
};
