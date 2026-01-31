import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FilterPanelProps {
  categories: Array<{ id: string; name: string }>;
  brands: string[];
  selectedCategory?: string;
  selectedBrand?: string;
  priceRange: [number, number];
  minRating?: number;
  onCategoryChange: (category: string) => void;
  onBrandChange: (brand: string) => void;
  onPriceChange: (range: [number, number]) => void;
  onRatingChange: (rating: number) => void;
  onReset: () => void;
}

export const FilterPanel = ({
  categories,
  brands,
  selectedCategory,
  selectedBrand,
  priceRange,
  minRating,
  onCategoryChange,
  onBrandChange,
  onPriceChange,
  onRatingChange,
  onReset,
}: FilterPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-card p-4">
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden w-full flex items-center justify-between font-semibold mb-4"
      >
        <span>Filters</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5" />
        ) : (
          <ChevronDown className="w-5 h-5" />
        )}
      </button>

      <div className={`${isOpen ? 'block' : 'hidden'} md:block space-y-6`}>
        {/* Categories */}
        <div>
          <h3 className="font-semibold text-neutral-900 mb-3">Category</h3>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="category"
                value=""
                checked={!selectedCategory}
                onChange={() => onCategoryChange('')}
                className="mr-2"
              />
              <span>All Categories</span>
            </label>
            {categories.map((category) => (
              <label key={category.id} className="flex items-center">
                <input
                  type="radio"
                  name="category"
                  value={category.id}
                  checked={selectedCategory === category.id}
                  onChange={() => onCategoryChange(category.id)}
                  className="mr-2"
                />
                <span>{category.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h3 className="font-semibold text-neutral-900 mb-3">Price Range</h3>
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="500"
              value={priceRange[1]}
              onChange={(e) =>
                onPriceChange([priceRange[0], Number(e.target.value)])
              }
              className="w-full"
            />
            <div className="flex justify-between text-sm text-neutral-600">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </div>

        {/* Rating */}
        <div>
          <h3 className="font-semibold text-neutral-900 mb-3">Minimum Rating</h3>
          <div className="space-y-2">
            {[4, 3, 2, 1].map((rating) => (
              <label key={rating} className="flex items-center">
                <input
                  type="radio"
                  name="rating"
                  value={rating}
                  checked={minRating === rating}
                  onChange={() => onRatingChange(rating)}
                  className="mr-2"
                />
                <span>{rating}+ Stars</span>
              </label>
            ))}
            <label className="flex items-center">
              <input
                type="radio"
                name="rating"
                value=""
                checked={!minRating}
                onChange={() => onRatingChange(0)}
                className="mr-2"
              />
              <span>Any Rating</span>
            </label>
          </div>
        </div>

        {/* Brand */}
        {brands.length > 0 && (
          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">Brand</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="brand"
                  value=""
                  checked={!selectedBrand}
                  onChange={() => onBrandChange('')}
                  className="mr-2"
                />
                <span>All Brands</span>
              </label>
              {brands.map((brand) => (
                <label key={brand} className="flex items-center">
                  <input
                    type="radio"
                    name="brand"
                    value={brand}
                    checked={selectedBrand === brand}
                    onChange={() => onBrandChange(brand)}
                    className="mr-2"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Reset */}
        <button
          onClick={onReset}
          className="w-full py-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

