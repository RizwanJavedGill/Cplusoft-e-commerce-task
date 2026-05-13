import { useNavigate } from 'react-router-dom';
import {
  VariantSelector, LoadingSpinner, ErrorMessage, Badge,
  Breadcrumb, QuantityStepper, ProductImage, Button, GlassPanel,
} from '@components';
import { useProductDetail } from './useProductDetail';

export const ProductDetail = () => {
  const navigate = useNavigate();
  const {
    query,
    product,
    hasVariants,
    allSelected,
    matchedVariant,
    effectivePrice,
    stockAvailable,
    isOutOfStock,
    canAddToCart,
    missingType,
    selectedOptions,
    quantity,
    addingToCart,
    handleSelect,
    handleAddToCart,
    handleQuantityChange,
  } = useProductDetail();

  if (query.isLoading) return <LoadingSpinner className="mt-20" size="lg" />;
  if (query.error || !product)
    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <ErrorMessage
          message={query.error instanceof Error ? query.error.message : 'Product not found'}
          onRetry={() => query.refetch()}
        />
      </div>
    );

  const addToCartLabel = addingToCart
    ? 'Adding…'
    : isOutOfStock
    ? 'Out of Stock'
    : !allSelected
    ? `Select ${missingType?.name ?? 'options'}`
    : 'Add to Cart';

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 animate-page">
      <Breadcrumb items={[{ label: 'Products', to: '/' }, { label: product.title }]} />

      <div className="grid gap-10 lg:grid-cols-2">

        {/* Product image */}
        <GlassPanel as="figure" className="aspect-square overflow-hidden !p-0 m-0">
          <ProductImage src={product.images[0]} alt={product.title} placeholderSize="lg" />
        </GlassPanel>

        {/* Product details */}
        <GlassPanel as="section" aria-label="Product details" className="flex flex-col">

          {/* Category + status badges */}
          <div className="mb-2 flex items-center gap-2">
            <Badge variant="blue">{product.category}</Badge>
            <Badge variant={product.status === 'active' ? 'green' : 'gray'}>{product.status}</Badge>
          </div>

          <h1 className="mb-3 text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
            {product.title}
          </h1>

          {/* Price */}
          <p className="mb-4 flex items-baseline gap-2">
            <strong
              className="text-3xl font-extrabold text-gradient"
              aria-label={`Price: $${effectivePrice.toFixed(2)}`}
            >
              ${effectivePrice.toFixed(2)}
            </strong>
            {matchedVariant?.priceOverride != null && (
              <s className="text-sm text-gray-400 dark:text-gray-500" aria-label={`Original price: $${product.basePrice.toFixed(2)}`}>
                ${product.basePrice.toFixed(2)}
              </s>
            )}
          </p>

          <p className="mb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
            {product.description}
          </p>

          {/* Variant selector */}
          {hasVariants && (
            <div className="mb-6">
              <VariantSelector
                variantTypes={product.variantTypes}
                variants={product.variants}
                selected={selectedOptions}
                onSelect={handleSelect}
              />
            </div>
          )}

          {/* Stock indicator */}
          {allSelected && hasVariants && matchedVariant && (
            <p className="mb-4 text-sm font-medium" aria-live="polite">
              {matchedVariant.stock > 0 ? (
                <span className="text-green-600 dark:text-green-400">
                  ✓ {matchedVariant.stock} in stock
                  {matchedVariant.stock <= 5 && (
                    <span className="ml-1 text-orange-500 dark:text-orange-400">(low stock!)</span>
                  )}
                </span>
              ) : (
                <span className="text-red-600 dark:text-red-400">✗ Out of stock</span>
              )}
              <span className="ml-3 text-xs text-gray-400 dark:text-gray-500">SKU: {matchedVariant.sku}</span>
            </p>
          )}

          {/* Quantity */}
          {!isOutOfStock && allSelected && (
            <div className="mb-6">
              <QuantityStepper
                value={quantity}
                min={1}
                max={stockAvailable === Infinity ? undefined : stockAvailable}
                onChange={handleQuantityChange}
              />
            </div>
          )}

          {/* CTA */}
          <div className="mt-auto flex gap-3">
            <Button
              fullWidth
              size="lg"
              onClick={handleAddToCart}
              disabled={!canAddToCart || isOutOfStock}
              loading={addingToCart}
            >
              {addToCartLabel}
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/cart')}>
              View Cart
            </Button>
          </div>

        </GlassPanel>
      </div>
    </main>
  );
};
