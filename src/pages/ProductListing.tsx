import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Grid, List, SlidersHorizontal } from 'lucide-react';
import { getProducts, getCategories } from '../services/api';
import { useCart } from '../hooks/useCart';
import type { Product, Category } from '../types';
import { ProductGrid } from '../components/ProductGrid';
import { FilterPanel } from '../components/FilterPanel';
import { Button } from '../components/Button';
import { addToRecentlyViewed } from '../services/api';

export const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || ''
  );
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [minRating, setMinRating] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get('search') || ''
  );

  const { addToCart } = useCart();

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [productsData, categoriesData] = await Promise.all([
          getProducts({
            category: selectedCategory || undefined,
            search: searchQuery || undefined,
            minPrice: priceRange[0],
            maxPrice: priceRange[1],
            rating: minRating || undefined,
            brand: selectedBrand || undefined,
          }),
          getCategories(),
        ]);

        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [selectedCategory, selectedBrand, priceRange, minRating, searchQuery]);

  const handleAddToCart = (product: Product) => {
    addToCart({
      productId: product.id,
      product,
      quantity: 1,
    });
    addToRecentlyViewed(product);
  };

  const handleResetFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange([0, 500]);
    setMinRating(0);
    setSearchQuery('');
    setSearchParams({});
  };

  const brands = Array.from(
    new Set(products.map((p) => p.brand))
  ).sort();

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="lg:sticky lg:top-24">
              <FilterPanel
                categories={categories}
                brands={brands}
                selectedCategory={selectedCategory}
                selectedBrand={selectedBrand}
                priceRange={priceRange}
                minRating={minRating}
                onCategoryChange={setSelectedCategory}
                onBrandChange={setSelectedBrand}
                onPriceChange={setPriceRange}
                onRatingChange={setMinRating}
                onReset={handleResetFilters}
              />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-neutral-900">
                  {searchQuery ? `Search: "${searchQuery}"` : 'All Products'}
                </h1>
                <p className="text-sm text-neutral-600 mt-1">
                  {products.length} products found
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  <SlidersHorizontal className="w-4 h-4 mr-1" />
                  Filters
                </Button>
                <div className="flex border border-neutral-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setView('grid')}
                    className={`p-2 ${
                      view === 'grid'
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-neutral-600 hover:bg-neutral-100'
                    }`}
                    aria-label="Grid view"
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setView('list')}
                    className={`p-2 ${
                      view === 'list'
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-neutral-600 hover:bg-neutral-100'
                    }`}
                    aria-label="List view"
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Filters */}
            {showFilters && (
              <div className="lg:hidden mb-6">
                <FilterPanel
                  categories={categories}
                  brands={brands}
                  selectedCategory={selectedCategory}
                  selectedBrand={selectedBrand}
                  priceRange={priceRange}
                  minRating={minRating}
                  onCategoryChange={setSelectedCategory}
                  onBrandChange={setSelectedBrand}
                  onPriceChange={setPriceRange}
                  onRatingChange={setMinRating}
                  onReset={handleResetFilters}
                />
              </div>
            )}

            {/* Products */}
            <ProductGrid
              products={products}
              onAddToCart={handleAddToCart}
              view={view}
              isLoading={isLoading}
            />
          </main>
        </div>
      </div>
    </div>
  );
};

