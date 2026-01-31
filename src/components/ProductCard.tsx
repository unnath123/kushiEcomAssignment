import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '../types';
import { formatPrice, calculateDiscount } from '../utils/format';
import { Button } from './Button';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  view?: 'grid' | 'list';
}

export const ProductCard = ({ product, onAddToCart, view = 'grid' }: ProductCardProps) => {
  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  if (view === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex gap-4 p-4 bg-white rounded-xl shadow-card hover:shadow-card-hover transition-shadow"
      >
        <Link to={`/product/${product.id}`} className="flex-shrink-0">
          <img
            src={product.image}
            alt={product.title}
            className="w-32 h-32 object-cover rounded-lg"
            loading="lazy"
          />
        </Link>
        <div className="flex-1 flex flex-col">
          <div className="flex-1">
            <Link to={`/product/${product.id}`}>
              <h3 className="text-lg font-semibold text-neutral-900 hover:text-primary-600 transition-colors">
                {product.title}
              </h3>
            </Link>
            <p className="text-sm text-neutral-600 mt-1 line-clamp-2">
              {product.description}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium ml-1">{product.rating}</span>
                <span className="text-sm text-neutral-500 ml-1">
                  ({product.reviewCount})
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-neutral-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-neutral-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="text-sm font-medium text-error">
                    -{discount}%
                  </span>
                </>
              )}
            </div>
            <Button
              size="sm"
              onClick={() => onAddToCart?.(product)}
              disabled={!product.inStock}
            >
              <ShoppingCart className="w-4 h-4 mr-1" />
              Add to Cart
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden"
    >
      <Link to={`/product/${product.id}`} className="block relative">
        <div className="relative aspect-square overflow-hidden bg-neutral-100">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {discount > 0 && (
            <span className="absolute top-2 left-2 bg-error text-white text-xs font-bold px-2 py-1 rounded-md">
              -{discount}%
            </span>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-neutral-900/50 flex items-center justify-center">
              <span className="text-white font-semibold">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-neutral-900 line-clamp-2 hover:text-primary-600 transition-colors">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-1">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-sm text-neutral-500">({product.reviewCount})</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-neutral-900">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-neutral-500 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="sm"
            fullWidth
            onClick={() => onAddToCart?.(product)}
            disabled={!product.inStock}
          >
            <ShoppingCart className="w-4 h-4 mr-1" />
            Quick Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

