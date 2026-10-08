import React, { useState, useMemo } from 'react';
import { Search, Filter, ArrowRight, Utensils, Sparkles } from 'lucide-react';
import { PageId, ProductCategorySlug, Product } from '../types';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

interface ProductsPageProps {
  initialCategory?: ProductCategorySlug;
  onNavigate: (page: PageId, extra?: { categorySlug?: ProductCategorySlug; productId?: string; recipeId?: string }) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ initialCategory, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category match
      if (selectedCategory !== 'all' && product.categorySlug !== selectedCategory) {
        return false;
      }
      // Dietary match
      if (dietaryFilter !== 'all' && !product.dietary.includes(dietaryFilter as any)) {
        return false;
      }
      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesCat = product.categoryName.toLowerCase().includes(q);
        const matchesIng = product.ingredients.some((ing) => ing.toLowerCase().includes(q));
        if (!matchesName && !matchesDesc && !matchesCat && !matchesIng) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-[#FAF6EE] border border-[#E8DFC9] rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto">
        <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
          The Delmaine Range
        </span>
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#252721] mt-2">
          Pantry & Fresh Food Discovery
        </h1>
        <p className="text-sm sm:text-base text-[#736B5C] mt-3 max-w-2xl mx-auto leading-relaxed">
          From fresh pasta crafted daily with New Zealand free-range eggs to sun-ripened Italian tomatoes and hand-stuffed antipasto, explore our full collection of verified culinary products.
        </p>

        {/* Search bar inside header */}
        <div className="mt-8 max-w-md mx-auto relative">
          <Search className="w-4 h-4 text-[#8C8271] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ingredient, pasta shape, or sauce..."
            className="w-full bg-white text-xs sm:text-sm pl-10 pr-4 py-3 rounded-full border border-[#D5C8B2] focus:outline-none focus:border-[#C94F3D] shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#8C8271] hover:text-[#252721]"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Filter Bars */}
      <div className="space-y-4">
        {/* Category Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#C94F3D] text-white shadow-xs'
                : 'bg-white text-[#252721] border border-[#E0D5C1] hover:bg-[#FAF6EE]'
            }`}
          >
            All Ranges ({PRODUCTS.length})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition-all ${
                selectedCategory === cat.slug
                  ? 'bg-[#C94F3D] text-white shadow-xs'
                  : 'bg-white text-[#252721] border border-[#E0D5C1] hover:bg-[#FAF6EE]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dietary Preferences (Functional Buttons) */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E8DFC9] text-xs">
          <span className="text-[#736B5C] font-semibold mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-[#596746]" />
            Dietary:
          </span>
          {['all', 'Vegetarian', 'Gluten Free', 'Dairy Free', 'Vegan'].map((diet) => (
            <button
              key={diet}
              onClick={() => setDietaryFilter(diet)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                dietaryFilter === diet
                  ? 'bg-[#252721] text-white'
                  : 'bg-[#EDE5D6] text-[#252721] hover:bg-[#E0D5C1]'
              }`}
            >
              {diet === 'all' ? 'All Diets' : diet}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Product Grid */}
      <div>
        <div className="flex items-center justify-between mb-6 text-xs text-[#736B5C]">
          <span>Showing {filteredProducts.length} verified products</span>
          {selectedCategory !== 'all' && (
            <button
              onClick={() => onNavigate('category', { categorySlug: selectedCategory as any })}
              className="text-[#C94F3D] font-semibold hover:underline flex items-center gap-1"
            >
              <span>View dedicated category landing page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-[#E8DFC9]">
            <Utensils className="w-10 h-10 text-[#8C8271] mx-auto mb-3" />
            <h3 className="font-editorial text-xl font-bold text-[#252721]">
              No products found matching your filter criteria
            </h3>
            <p className="text-xs text-[#736B5C] mt-1 max-w-sm mx-auto">
              Try selecting "All Ranges" or clearing your dietary filters to view our full Mediterranean pantry.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setDietaryFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 bg-[#C94F3D] text-white text-xs font-semibold rounded-md"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(p) => onNavigate('product-detail', { productId: p.id, categorySlug: p.categorySlug })}
                onViewCategory={(cat) => setSelectedCategory(cat)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Sourcing & Retailer Availability Disclaimer */}
      <div className="bg-[#FAF6EE] p-5 rounded-lg border border-[#E8DFC9] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#736B5C]">
        <div>
          <p className="font-semibold text-[#252721]">Where to Find Delmaine in New Zealand</p>
          <p className="mt-0.5">
            Available nationwide at Woolworths / Countdown, New World, PAK’nSAVE, Farro Fresh, Moore Wilson’s, and independent specialty delis.
          </p>
        </div>
        <button
          onClick={() => onNavigate('contact')}
          className="text-xs font-semibold text-[#596746] hover:text-[#C94F3D] whitespace-nowrap"
        >
          Retail Stockist Inquiries →
        </button>
      </div>

    </div>
  );
};
