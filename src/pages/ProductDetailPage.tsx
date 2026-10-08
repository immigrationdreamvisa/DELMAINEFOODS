import React from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, ShoppingBag, Utensils, CheckCircle2, AlertCircle } from 'lucide-react';
import { PageId, ProductCategorySlug, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { RECIPES } from '../data/recipes';
import { FoodVisual } from '../components/FoodVisual';
import { ProductCard } from '../components/ProductCard';
import { RecipeCard } from '../components/RecipeCard';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (page: PageId, extra?: { categorySlug?: ProductCategorySlug; productId?: string; recipeId?: string }) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId, onNavigate }) => {
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  // Related products in same category
  const relatedProducts = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 3);

  // Recipes paired with this product
  const pairedRecipes = RECIPES.filter(
    (r) => product.pairedRecipeIds.includes(r.id) || r.pairedProductIds.includes(product.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => onNavigate('category', { categorySlug: product.categorySlug })}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#596746] hover:text-[#C94F3D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {product.categoryName}</span>
        </button>
      </div>

      {/* Main Product Showcase Block */}
      <div className="bg-white rounded-2xl border border-[#E8DFC9] p-6 sm:p-10 lg:p-12 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-xl overflow-hidden border border-[#E8DFC9] bg-[#FAF6EE] shadow-sm">
              <FoodVisual
                type={product.visualType}
                imageSrc={product.imageSrc}
                title={product.name}
                aspect="4:3"
                className="w-full"
              />
            </div>

            {/* Packaging / Format callout */}
            <div className="mt-4 p-4 bg-[#FAF6EE] rounded-lg border border-[#E8DFC9] flex items-center justify-between text-xs text-[#252721]">
              <span className="font-semibold">Format / Pack Size:</span>
              <span className="font-bold text-[#C94F3D]">{product.packSize}</span>
            </div>

            {/* Dietary callouts (clean text list) */}
            {product.dietary.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#596746]">
                <span className="font-semibold text-[#252721]">Dietary suitability:</span>
                {product.dietary.map((d, i) => (
                  <span key={d} className="font-medium">
                    {d}{i < product.dietary.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Product Information Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              {/* Category & Origin kicker (NO PILLS) */}
              <div className="flex items-center gap-2 text-xs text-[#596746] font-semibold uppercase tracking-wider mb-2">
                <span>{product.categoryName}</span>
                <span aria-hidden="true">·</span>
                <span>{product.origin}</span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#252721] leading-tight">
                {product.name}
              </h1>

              <p className="text-sm font-semibold text-[#596746] mt-2">
                {product.tagline}
              </p>

              <p className="text-xs sm:text-sm text-[#524B3D] mt-3 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Serving Suggestions */}
            <div className="bg-[#FAF6EE] p-5 rounded-xl border border-[#E8DFC9]">
              <h3 className="font-editorial text-sm font-bold text-[#252721] flex items-center gap-2">
                <Utensils className="w-4 h-4 text-[#C94F3D]" />
                <span>Culinary & Serving Suggestions</span>
              </h3>
              <p className="text-xs text-[#524B3D] mt-2 leading-relaxed">
                {product.servingSuggestions}
              </p>
            </div>

            {/* Storage Instructions */}
            <div className="text-xs text-[#736B5C] border-t border-[#F2ECE0] pt-4">
              <span className="font-bold text-[#252721] block mb-1">Storage & Handling:</span>
              <p>{product.storage}</p>
            </div>

            {/* Verified Ingredients & Allergens */}
            <div className="space-y-3 border-t border-[#F2ECE0] pt-4">
              <div>
                <span className="text-xs font-bold text-[#252721] block mb-1.5 uppercase tracking-wide">
                  Verified Ingredients
                </span>
                <p className="text-xs text-[#524B3D] leading-relaxed bg-[#FAF6EE] p-3 rounded border border-[#E8DFC9]">
                  {product.ingredients.join(', ')}.
                </p>
              </div>

              {product.allergens.length > 0 && (
                <div className="flex items-start gap-2 text-xs text-[#C94F3D] bg-red-50/70 p-3 rounded border border-red-100">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Allergen Information: </span>
                    <span>{product.allergens.join(' · ')}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Verified Retail Availability (NO FAKE CART) */}
            <div className="border-t border-[#F2ECE0] pt-4 space-y-2">
              <span className="text-xs font-bold text-[#252721] block uppercase tracking-wide">
                Where to Buy in New Zealand
              </span>
              <p className="text-xs text-[#736B5C]">
                Available in the chiller or specialty international pantry aisles at:
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#252721]">
                {product.retailers.map((retailer) => (
                  <span
                    key={retailer}
                    className="px-3 py-1.5 bg-[#FAF6EE] border border-[#E0D5C1] rounded-md"
                  >
                    {retailer}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Paired Recipes Section */}
      {pairedRecipes.length > 0 && (
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
              In the Kitchen
            </span>
            <h2 className="font-editorial text-2xl font-bold text-[#252721] mt-1">
              Cook with {product.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pairedRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onSelect={(r) => onNavigate('recipe-detail', { recipeId: r.id })}
              />
            ))}
          </div>
        </section>
      )}

      {/* Related Products in the same range */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-[#E8DFC9]">
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-2xl font-bold text-[#252721]">
              More from the {product.categoryName} Range
            </h3>
            <button
              onClick={() => onNavigate('category', { categorySlug: product.categorySlug })}
              className="text-xs font-semibold text-[#C94F3D] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelect={(selected) => onNavigate('product-detail', { productId: selected.id, categorySlug: selected.categorySlug })}
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
