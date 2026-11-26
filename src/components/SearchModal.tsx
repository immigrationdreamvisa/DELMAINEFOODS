import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, ArrowRight, Utensils, BookOpen, Layers } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { RECIPES } from '../data/recipes';
import { PageId, ProductCategorySlug } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, extra?: { categorySlug?: ProductCategorySlug; productId?: string; recipeId?: string }) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { products: [], recipes: [] };

    const matchedProducts = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.ingredients.some((ing) => ing.toLowerCase().includes(q))
    ).slice(0, 6);

    const matchedRecipes = RECIPES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.theme.toLowerCase().includes(q) ||
        r.ingredients.some((sec) => sec.items.some((item) => item.name.toLowerCase().includes(q)))
    ).slice(0, 4);

    return { products: matchedProducts, recipes: matchedRecipes };
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#252721]/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-[#FAF6EE] border border-[#E4DAC6] rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-150">
        
        {/* Search Input Bar */}
        <div className="relative border-b border-[#E4DAC6] p-4 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#596746]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pasta, sauces, recipes, antipasto, ingredients..."
            autoFocus
            className="w-full bg-transparent text-sm sm:text-base text-[#252721] placeholder-[#8E8675] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-[#8E8675] hover:text-[#252721] hover:bg-[#EFE7D8]"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {query.trim() === '' ? (
            <div className="py-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#596746]">
                Popular Culinary Inquiries
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-3">
                {['Tortellini', 'Kalamata Olives', 'Basil Pesto', 'Cannellini Beans', 'Gnocchi', 'Stuffed Peppers'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="text-xs px-3 py-1.5 rounded-md bg-[#EDE5D6] hover:bg-[#E2D6C0] text-[#252721] transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults.products.length === 0 && searchResults.recipes.length === 0 ? (
            <div className="py-8 text-center text-sm text-[#736B5C]">
              <p className="font-editorial text-base font-medium text-[#252721]">
                No matching results found for "{query}"
              </p>
              <p className="text-xs mt-1 text-[#8C8271]">
                Try searching for general terms like "pasta", "tomato", "beans", or "olives".
              </p>
            </div>
          ) : (
            <>
              {/* Products Found */}
              {searchResults.products.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-[#596746]">
                    <Utensils className="w-3.5 h-3.5 text-[#C94F3D]" />
                    <span>Products ({searchResults.products.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.products.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          onClose();
                          onNavigate('product-detail', { productId: p.id, categorySlug: p.categorySlug });
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-white border border-transparent hover:border-[#E4DAC6] transition-all flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {p.imageSrc && (
                            <img
                              src={p.imageSrc}
                              alt={p.name}
                              onError={(e) => {
                                (e.currentTarget as HTMLImageElement).src = '/images/fresh_tortellini.jpg';
                              }}
                              className="w-10 h-10 rounded-md object-cover border border-[#E8DFC9] shrink-0"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#252721] group-hover:text-[#C94F3D] transition-colors truncate">
                              {p.name}
                            </p>
                            <p className="text-xs text-[#736B5C] mt-0.5 truncate">
                              {p.categoryName} · {p.packSize}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#C94F3D] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Recipes Found */}
              {searchResults.recipes.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-[#596746]">
                    <BookOpen className="w-3.5 h-3.5 text-[#C94F3D]" />
                    <span>Recipes ({searchResults.recipes.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.recipes.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => {
                          onClose();
                          onNavigate('recipe-detail', { recipeId: r.id });
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-white border border-transparent hover:border-[#E4DAC6] transition-all flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {r.imageSrc && (
                            <img
                              src={r.imageSrc}
                              alt={r.title}
                              onError={(e) => {
                                (e.currentTarget as HTMLImageElement).src = '/images/hero_spread.jpg';
                              }}
                              className="w-10 h-10 rounded-md object-cover border border-[#E8DFC9] shrink-0"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#252721] group-hover:text-[#C94F3D] transition-colors truncate">
                              {r.title}
                            </p>
                            <p className="text-xs text-[#736B5C] mt-0.5 truncate">
                              {r.theme} · {r.prepMinutes + r.cookMinutes} mins · Serves {r.servings}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#C94F3D] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-[#EFE7D8] px-4 py-2.5 border-t border-[#E4DAC6] flex items-center justify-between text-[11px] text-[#736B5C]">
          <span>Tip: Press ESC to exit search</span>
          <button
            onClick={() => {
              onClose();
              onNavigate('products');
            }}
            className="font-medium text-[#C94F3D] hover:underline"
          >
            Explore Full Range →
          </button>
        </div>

      </div>
    </div>
  );
};
