import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, Users, Printer, CheckSquare, Square, ChefHat, Sparkles } from 'lucide-react';
import { PageId, Recipe } from '../types';
import { RECIPES } from '../data/recipes';
import { PRODUCTS } from '../data/products';
import { FoodVisual } from '../components/FoodVisual';
import { ProductCard } from '../components/ProductCard';

interface RecipeDetailPageProps {
  recipeId: string;
  onNavigate: (page: PageId, extra?: { recipeId?: string; productId?: string; categorySlug?: any }) => void;
}

export const RecipeDetailPage: React.FC<RecipeDetailPageProps> = ({ recipeId, onNavigate }) => {
  const recipe = RECIPES.find((r) => r.id === recipeId) || RECIPES[0];

  // Interactive Serving Scaler state
  const baseServings = recipe.servings || 4;
  const [currentServings, setCurrentServings] = useState<number>(baseServings);

  // Checked ingredients state for live cook mode
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});

  const toggleIngredient = (name: string) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  // Scaling multiplier
  const scale = currentServings / baseServings;

  const handlePrint = () => {
    window.print();
  };

  // Paired Delmaine Products
  const pairedProducts = PRODUCTS.filter((p) => recipe.pairedProductIds.includes(p.id));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Navigation & Print Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onNavigate('recipes')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#596746] hover:text-[#C94F3D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Recipe Journal</span>
        </button>

        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#252721] bg-white border border-[#D5C8B2] rounded-md hover:bg-[#FAF6EE] shadow-2xs transition-colors"
          title="Print formatted recipe card"
        >
          <Printer className="w-3.5 h-3.5 text-[#596746]" />
          <span>Print Recipe</span>
        </button>
      </div>

      {/* Main Cookbook Header Banner */}
      <article className="bg-white rounded-2xl border border-[#E8DFC9] p-6 sm:p-10 lg:p-12 shadow-xs space-y-8">
        
        {/* Title & Metadata */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#596746]">
            <span>{recipe.theme}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.difficulty}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#252721] leading-tight">
            {recipe.title}
          </h1>

          <p className="text-sm sm:text-base text-[#596746] font-medium max-w-2xl mx-auto">
            {recipe.subtitle}
          </p>

          <p className="text-xs sm:text-sm text-[#524B3D] leading-relaxed max-w-2xl mx-auto pt-2">
            {recipe.intro}
          </p>

          {/* Quick Metrics */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-[#252721] font-semibold">
            <div className="flex items-center gap-1.5 bg-[#FAF6EE] px-3.5 py-1.5 rounded-full border border-[#E8DFC9]">
              <Clock className="w-3.5 h-3.5 text-[#C94F3D]" />
              <span>Prep: {recipe.prepMinutes} mins</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#FAF6EE] px-3.5 py-1.5 rounded-full border border-[#E8DFC9]">
              <Clock className="w-3.5 h-3.5 text-[#C94F3D]" />
              <span>Cook: {recipe.cookMinutes} mins</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#FAF6EE] px-3.5 py-1.5 rounded-full border border-[#E8DFC9]">
              <Users className="w-3.5 h-3.5 text-[#596746]" />
              <span>Total: {recipe.prepMinutes + recipe.cookMinutes} mins</span>
            </div>
          </div>
        </div>

        {/* Feature Culinary Visual */}
        <div className="rounded-xl overflow-hidden border border-[#E8DFC9] bg-[#FAF6EE] shadow-sm">
          <FoodVisual
            type={recipe.visualType}
            imageSrc={recipe.imageSrc}
            title={recipe.title}
            aspect="16:9"
            className="w-full max-h-[420px]"
          />
        </div>

        {/* Ingredients & Scaler Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
          
          {/* Left Column: Ingredients & Scaler */}
          <div className="lg:col-span-5 bg-[#FAF6EE] p-6 sm:p-7 rounded-xl border border-[#E8DFC9] space-y-6">
            
            {/* Serving Scaler */}
            <div className="flex items-center justify-between border-b border-[#E0D5C1] pb-4">
              <span className="text-xs font-bold text-[#252721] uppercase tracking-wider">
                Servings:
              </span>
              <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-[#D5C8B2]">
                {[2, 4, 6, 8].map((num) => (
                  <button
                    key={num}
                    onClick={() => setCurrentServings(num)}
                    className={`px-2.5 py-1 text-xs font-bold rounded transition-colors ${
                      currentServings === num
                        ? 'bg-[#C94F3D] text-white'
                        : 'text-[#252721] hover:bg-[#F2ECE0]'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {/* Ingredient Checklist */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#736B5C]">
                <span className="font-semibold text-[#252721]">Ingredient Checklist:</span>
                <span className="text-[11px]">Click to mark as ready</span>
              </div>

              {recipe.ingredients.map((sec, secIdx) => (
                <div key={secIdx} className="space-y-2">
                  {sec.sectionTitle && (
                    <p className="text-xs font-bold uppercase text-[#596746] tracking-wider pt-1">
                      {sec.sectionTitle}
                    </p>
                  )}
                  <ul className="space-y-2">
                    {sec.items.map((item) => {
                      const isChecked = !!checkedIngredients[item.name];
                      const scaledAmount = Math.round(item.amount * scale * 10) / 10;

                      return (
                        <li
                          key={item.name}
                          onClick={() => toggleIngredient(item.name)}
                          className={`flex items-start gap-2.5 p-2 rounded cursor-pointer transition-colors text-xs ${
                            isChecked
                              ? 'bg-white/50 text-[#8C8271] line-through'
                              : 'hover:bg-white text-[#252721]'
                          }`}
                        >
                          <button
                            type="button"
                            className="mt-0.5 text-[#596746] shrink-0"
                            aria-label={`Toggle ${item.name}`}
                          >
                            {isChecked ? (
                              <CheckSquare className="w-4 h-4 text-[#596746]" />
                            ) : (
                              <Square className="w-4 h-4 text-[#8C8271]" />
                            )}
                          </button>
                          <div className="leading-snug">
                            <span className="font-semibold">
                              {scaledAmount} {item.unit}{' '}
                            </span>
                            <span>{item.name}</span>
                            {item.isDelmaineProduct && (
                              <span className="block text-[10px] text-[#C94F3D] font-bold mt-0.5">
                                ★ Delmaine Pantry Product
                              </span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Chef's Pro Tip */}
            <div className="bg-white p-4 rounded-lg border border-[#E0D5C1] space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#C94F3D]">
                <ChefHat className="w-4 h-4" />
                <span>Chef's Journal Tip</span>
              </div>
              <p className="text-xs text-[#524B3D] leading-relaxed">
                {recipe.chefTip}
              </p>
            </div>

          </div>

          {/* Right Column: Step-by-Step Instructions */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-editorial text-xl font-bold text-[#252721]">
              Preparation & Cooking Steps
            </h3>

            <div className="space-y-6">
              {recipe.steps.map((step) => (
                <div key={step.stepNumber} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#C94F3D] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 shadow-2xs">
                    {step.stepNumber}
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <h4 className="font-editorial text-base font-bold text-[#252721]">
                      {step.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#524B3D] leading-relaxed">
                      {step.instruction}
                    </p>
                    {step.tip && (
                      <p className="text-xs text-[#596746] bg-[#FAF6EE] p-2.5 rounded border border-[#E8DFC9] italic">
                        Tip: {step.tip}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Sharing & Community */}
            <div className="pt-6 border-t border-[#F2ECE0] flex items-center justify-between text-xs text-[#736B5C]">
              <span>Made this dish? Share with #DelmaineKitchen</span>
              <button
                onClick={handlePrint}
                className="text-[#C94F3D] font-semibold hover:underline"
              >
                Print Recipe Card
              </button>
            </div>

          </div>

        </div>

      </article>

      {/* Featured Delmaine Pantry Items for this Recipe */}
      {pairedProducts.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
                The Pantry Connection
              </span>
              <h3 className="font-editorial text-2xl font-bold text-[#252721]">
                Delmaine Products in This Recipe
              </h3>
            </div>
            <button
              onClick={() => onNavigate('products')}
              className="text-xs font-semibold text-[#596746] hover:text-[#C94F3D] flex items-center gap-1"
            >
              <span>Explore All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pairedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(p) => onNavigate('product-detail', { productId: p.id, categorySlug: p.categorySlug })}
              />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
