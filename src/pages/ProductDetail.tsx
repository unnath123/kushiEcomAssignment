import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, ZoomIn, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { getProduct, addToRecentlyViewed } from '../services/api';
import { useCart } from '../hooks/useCart';
import type { Product, ProductVariant } from '../types';
import { formatPrice, calculateDiscount } from '../utils/format';
import { Button } from '../components/Button';

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'shipping'>('description');
  const [isLoading, setIsLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const data = await getProduct(id);
        setProduct(data);
        addToRecentlyViewed(data);
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    addToCart({
      productId: product.id,
      product,
      quantity,
      selectedVariant: Object.keys(selectedVariants).length > 0
        ? {
            type: Object.keys(selectedVariants)[0],
            value: Object.values(selectedVariants)[0],
          }
        : undefined,
    });

    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Button onClick={() => navigate('/products')}>Back to Products</Button>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  const groupedVariants = product.variants?.reduce((acc, variant) => {
    if (!acc[variant.type]) {
      acc[variant.type] = [];
    }
    acc[variant.type].push(variant);
    return acc;
  }, {} as Record<string, ProductVariant[]>);

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-neutral-600">
          <button onClick={() => navigate('/')} className="hover:text-primary-600">
            Home
          </button>
          {' / '}
          <button
            onClick={() => navigate(`/products?category=${product.category}`)}
            className="hover:text-primary-600"
          >
            {product.category}
          </button>
          {' / '}
          <span className="text-neutral-900">{product.title}</span>
        </nav>

        <div className="bg-white rounded-xl shadow-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-8">
            {/* Image Gallery */}
            <div>
              <div className="relative aspect-square bg-neutral-100 rounded-lg overflow-hidden mb-4 group">
                <img
                  src={product.images[selectedImage] || product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <ZoomIn className="w-8 h-8 text-white" />
                </div>
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                        selectedImage === idx
                          ? 'border-primary-600'
                          : 'border-transparent'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.title} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                {product.title}
              </h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="ml-1 font-medium">{product.rating}</span>
                </div>
                <span className="text-neutral-500">
                  ({product.reviewCount} reviews)
                </span>
                <span className="text-neutral-500">•</span>
                <span
                  className={
                    product.inStock
                      ? 'text-success font-medium'
                      : 'text-error font-medium'
                  }
                >
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-neutral-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-neutral-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="bg-error text-white text-sm font-bold px-2 py-1 rounded">
                      -{discount}%
                    </span>
                  </>
                )}
              </div>

              {/* Variants */}
              {groupedVariants &&
                Object.entries(groupedVariants).map(([type, variants]) => (
                  <div key={type} className="mb-4">
                    <label className="block text-sm font-medium text-neutral-700 mb-2 capitalize">
                      {type}:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {variants.map((variant) => (
                        <button
                          key={variant.id}
                          onClick={() =>
                            setSelectedVariants({
                              ...selectedVariants,
                              [type]: variant.value,
                            })
                          }
                          className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                            selectedVariants[type] === variant.value
                              ? 'border-primary-600 bg-primary-50 text-primary-700'
                              : 'border-neutral-300 hover:border-neutral-400'
                          }`}
                        >
                          {variant.value}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Quantity:
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border border-neutral-300 rounded-lg hover:bg-neutral-100"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border border-neutral-300 rounded-lg hover:bg-neutral-100"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <Button
                  size="lg"
                  fullWidth
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  fullWidth
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                >
                  Buy Now
                </Button>
              </div>

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-3">Key Features:</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-neutral-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t">
            <div className="flex border-b">
              {(['description', 'reviews', 'shipping'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-4 font-medium capitalize transition-colors ${
                    activeTab === tab
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="p-6">
              {activeTab === 'description' && (
                <p className="text-neutral-700 leading-relaxed">
                  {product.description}
                </p>
              )}
              {activeTab === 'reviews' && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    <span className="text-2xl font-bold">{product.rating}</span>
                    <span className="text-neutral-600">
                      ({product.reviewCount} reviews)
                    </span>
                  </div>
                  <p className="text-neutral-500">
                    Reviews are coming soon. Be the first to review this product!
                  </p>
                </div>
              )}
              {activeTab === 'shipping' && (
                <div>
                  <p className="text-neutral-700 mb-4">
                    {product.shippingInfo ||
                      'Free shipping on orders over $50. Usually ships within 2-3 business days.'}
                  </p>
                  <div className="space-y-2 text-sm text-neutral-600">
                    <p>• Free shipping on orders over $50</p>
                    <p>• Standard shipping: 2-3 business days</p>
                    <p>• Express shipping available at checkout</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-4 right-4 bg-success text-white px-6 py-3 rounded-lg shadow-lg z-50"
        >
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5" />
            <span>Added to cart!</span>
          </div>
        </motion.div>
      )}
    </div>
  );
};

