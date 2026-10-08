import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles, BookOpen } from 'lucide-react';
import { PageId, ProductCategorySlug } from '../types';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import { RECIPES } from '../data/recipes';
import { FoodVisual } from '../components/FoodVisual';
import { ProductCard } from '../components/ProductCard';
import { RecipeCard } from '../components/RecipeCard';

interface CategoryPageProps {
  categorySlug: ProductCategorySlug;
  onNavigate: (page: PageId, extra?: { categorySlug?: ProductCategorySlug; productId?: string; recipeId?: string }) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ categorySlug, onNavigate }) => {
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === categorySlug) || PRODUCT_CATEGORIES[0];
  const categoryProducts = PRODUCTS.filter((p) => p.categorySlug === categorySlug);

  // Find recipes using products in this category
  const relatedRecipes = RECIPES.filter((r) =>
    r.pairedProductIds.some((pId) => categoryProducts.some((p) => p.id === pId))
  );

  // Other categories for easy jumping
  const otherCategories = PRODUCT_CATEGORIES.filter((c) => c.slug !== categorySlug).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => onNavigate('products')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#596746] hover:text-[#C94F3D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Products</span>
        </button>
      </div>

      {/* Category Hero Banner */}
      <div className="bg-white rounded-2xl border border-[#E8DFC9] p-8 sm:p-12 overflow-hidden shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
              Delmaine Category Focus
            </span>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#252721]">
              {category.name}
            </h1>
            <p className="text-sm font-semibold text-[#596746]">
              {category.tagline}
            </p>
            <p className="text-xs sm:text-sm text-[#524B3D] leading-relaxed">
              {category.description}
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-[#736B5C]">
              <span>{category.accentText}</span>
              <span aria-hidden="true">·</span>
              <span>{categoryProducts.length} Verified Products in Range</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <FoodVisual
              type={category.visualType}
              imageSrc={category.imageSrc}
              title={category.name}
              aspect="4:3"
              className="rounded-xl border border-[#E8DFC9] shadow-sm"
            />
          </div>

        </div>
      </div>

      {/* Product Listings for this Category */}
      <section className="space-y-6">
        <div>
          <h2 className="font-editorial text-2xl font-bold text-[#252721]">
            Verified {category.name} Range
          </h2>
          <p className="text-xs text-[#736B5C] mt-1">
            Carefully produced and packaged for authentic flavour retention and optimal culinary use.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categoryProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(p) => onNavigate('product-detail', { productId: p.id, categorySlug: p.categorySlug })}
            />
          ))}
        </div>
      </section>

      {/* Related Recipes & Cooking Inspiration */}
      {relatedRecipes.length > 0 && (
        <section className="bg-[#FAF6EE] rounded-2xl border border-[#E8DFC9] p-8 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
                Kitchen Ideas
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#252721] mt-1">
                Recipes Featuring {category.name}
              </h2>
              <p className="text-xs text-[#736B5C] mt-1">
                Practical and appetising dishes created in our Auckland culinary kitchen.
              </p>
            </div>
            <button
              onClick={() => onNavigate('recipes')}
              className="text-xs font-semibold text-[#C94F3D] hover:underline flex items-center gap-1"
            >
              <span>Explore All Recipes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onSelect={(r) => onNavigate('recipe-detail', { recipeId: r.id })}
              />
            ))}
          </div>
        </section>
      )}

      {/* Explore Other Categories */}
      <section className="pt-6 border-t border-[#E8DFC9]">
        <h3 className="font-editorial text-xl font-bold text-[#252721] mb-4">
          Discover Other Delmaine Ranges
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {otherCategories.map((other) => (
            <button
              key={other.slug}
              onClick={() => onNavigate('category', { categorySlug: other.slug })}
              className="p-4 bg-white rounded-lg border border-[#E8DFC9] text-left hover:border-[#C94F3D] transition-colors group"
            >
              <p className="text-xs font-bold text-[#252721] group-hover:text-[#C94F3D] transition-colors truncate">
                {other.name}
              </p>
              <p className="text-[11px] text-[#736B5C] mt-0.5 truncate">
                {other.accentText}
              </p>
            </button>
          ))}
        </div>
      </section>

    </div>
  );
};
