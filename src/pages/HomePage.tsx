import React, { useState } from 'react';
import { ArrowRight, Clock, Sparkles, CheckCircle2, ChevronRight, Utensils, HeartHandshake, ShieldCheck, Recycle, Building2 } from 'lucide-react';
import { PageId, ProductCategorySlug, Product, Recipe } from '../types';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import { RECIPES } from '../data/recipes';
import { COMPANY_MILESTONES, FOOD_PHILOSOPHY } from '../data/company';
import { FoodVisual } from '../components/FoodVisual';
import { ProductCard } from '../components/ProductCard';
import { RecipeCard } from '../components/RecipeCard';

interface HomePageProps {
  onNavigate: (page: PageId, extra?: { categorySlug?: ProductCategorySlug; productId?: string; recipeId?: string }) => void;
  onOpenClubModal: () => void;
  onOpenB2BModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenClubModal,
  onOpenB2BModal
}) => {
  // Selected category in Discover the Pantry
  const [activeCategorySlug, setActiveCategorySlug] = useState<ProductCategorySlug>('fresh-pasta');

  // Interactive Pantry to Plate state
  const [selectedMealVibe, setSelectedMealVibe] = useState<'quick' | 'pasta' | 'sharing' | 'pantry'>('pasta');

  // Fine Food Club inline form
  const [inlineEmail, setInlineEmail] = useState('');
  const [inlineName, setInlineName] = useState('');
  const [inlineSuccess, setInlineSuccess] = useState(false);

  const activeCategory = PRODUCT_CATEGORIES.find((c) => c.slug === activeCategorySlug) || PRODUCT_CATEGORIES[0];
  const activeCategoryProducts = PRODUCTS.filter((p) => p.categorySlug === activeCategorySlug);

  const featuredProduct = PRODUCTS.find((p) => p.id === 'p-spinach-ricotta-tortellini') || PRODUCTS[0];
  const featuredRecipes = RECIPES.slice(0, 3);

  const handleInlineSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (inlineEmail.includes('@') && inlineName.trim()) {
      setInlineSuccess(true);
    }
  };

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      
      {/* SECTION B: HERO — Asymmetrical Food Editorial Composition */}
      <section className="relative pt-6 sm:pt-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Typography & Hero Story */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#596746]">
                <span className="w-2 h-2 rounded-full bg-[#C94F3D]" />
                <span>The Mediterranean Pantry Journal · New Zealand</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#252721] leading-[1.08]">
                Good Food. <br />
                <span className="text-[#C94F3D] italic font-serif">Great Flavour.</span> <br />
                Every Day.
              </h1>

              <p className="text-base sm:text-lg text-[#524B3D] leading-relaxed max-w-xl">
                Discover Mediterranean-inspired favourites, everyday pantry essentials, and delicious ideas to bring more flavour, warmth, and generous cooking to your table.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('products')}
                  className="px-6 py-3.5 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-sm font-semibold rounded-md shadow-xs transition-all flex items-center gap-2 group"
                >
                  <span>Explore Our Range</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onNavigate('recipes')}
                  className="px-6 py-3.5 bg-[#FAF6EE] hover:bg-white text-[#252721] border border-[#D5C8B2] text-sm font-semibold rounded-md transition-colors flex items-center gap-2"
                >
                  <span>Find Your Next Recipe</span>
                </button>
              </div>

              {/* Provenance note */}
              <div className="pt-4 border-t border-[#E8DFC9] flex items-center gap-6 text-xs text-[#736B5C]">
                <div>
                  <span className="font-bold text-[#252721] block font-editorial text-sm">Crafted in Auckland</span>
                  <span>Fresh daily with NZ free-range eggs</span>
                </div>
                <div className="w-px h-8 bg-[#D5C8B2]" />
                <div>
                  <span className="font-bold text-[#252721] block font-editorial text-sm">Authentic Terroir</span>
                  <span>Campania tomatoes & Greek Kalamatas</span>
                </div>
              </div>
            </div>

            {/* Right Asymmetrical Visual Composition */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <FoodVisual
                  type="pasta"
                  imageSrc="/images/hero_spread.jpg"
                  aspect="16:9"
                  className="w-full h-full min-h-[340px] sm:min-h-[420px]"
                />
                
                {/* Editorial Overlay Caption Card */}
                <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-black/5 shadow-md flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#596746]">
                      Today's Harvest & Craft
                    </span>
                    <p className="font-editorial text-base font-bold text-[#252721]">
                      Fresh Ricotta & Spinach Tortellini
                    </p>
                    <p className="text-xs text-[#736B5C]">
                      Durum semolina · Cook in 3 minutes
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate('product-detail', { productId: 'p-spinach-ricotta-tortellini' })}
                    className="p-2.5 rounded-full bg-[#F7F1E6] hover:bg-[#C94F3D] hover:text-white transition-colors text-[#252721]"
                    aria-label="View product details"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Small overlapping artisan accent badge with real photo */}
              <div className="hidden sm:flex items-center gap-3 absolute -top-4 -right-4 bg-white text-[#252721] p-3 rounded-xl shadow-xl border-2 border-[#E8DFC9] max-w-[210px]">
                <img
                  src="/images/making_tortellini.jpg"
                  alt="Crafting fresh tortellini"
                  className="w-12 h-12 rounded-lg object-cover border border-[#E8DFC9] shrink-0"
                />
                <div>
                  <p className="text-[10px] tracking-widest uppercase font-bold text-[#C94F3D]">
                    Rolled Daily
                  </p>
                  <p className="font-editorial text-xs font-semibold mt-0.5 leading-snug">
                    East Tamaki Auckland
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION C: DISCOVER THE PANTRY — Dynamic Interactive Explorer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
            The Delmaine Range
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#252721] mt-2">
            Your Pantry, With More Possibilities.
          </h2>
          <p className="text-sm text-[#736B5C] mt-3">
            Explore our verified collection of fresh pasta, Mediterranean sauces, sun-ripened tomatoes, and antipasto staples crafted for New Zealand home kitchens.
          </p>
        </div>

        {/* Horizontal Category Selector (Functional Segmented Buttons) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 pt-1 scrollbar-none border-b border-[#E8DFC9] mb-8">
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategorySlug(cat.slug)}
              className={`px-4 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition-all ${
                activeCategorySlug === cat.slug
                  ? 'bg-[#C94F3D] text-white shadow-xs'
                  : 'bg-white text-[#252721] border border-[#E0D5C1] hover:border-[#C94F3D]/50 hover:bg-[#FAF6EE]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dynamic Category Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Large Feature Banner for Active Category */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#E8DFC9] p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-[#596746] tracking-wider uppercase">
                  {activeCategory.accentText}
                </span>
                <span className="text-xs font-medium text-[#8C8271]">
                  {activeCategory.itemCount} Verified Products
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#252721]">
                {activeCategory.name}
              </h3>

              <p className="text-xs sm:text-sm text-[#524B3D] leading-relaxed mt-3">
                {activeCategory.description}
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-[#F2ECE0]">
              <FoodVisual
                type={activeCategory.visualType}
                imageSrc={activeCategory.imageSrc}
                aspect="16:9"
                className="rounded-lg mb-4"
              />
              <button
                onClick={() => onNavigate('category', { categorySlug: activeCategory.slug })}
                className="w-full py-2.5 px-4 bg-[#F7F1E6] hover:bg-[#C94F3D] hover:text-white text-[#252721] text-xs font-semibold rounded-md border border-[#D5C8B2] transition-colors flex items-center justify-center gap-2 group"
              >
                <span>View All {activeCategory.name}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Supporting Product Tiles */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeCategoryProducts.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(p) => onNavigate('product-detail', { productId: p.id, categorySlug: p.categorySlug })}
              />
            ))}
          </div>

        </div>
      </section>

      {/* SECTION D: FEATURED PRODUCT STORY — Editorial Spotlight */}
      <section className="bg-[#FAF6EE] border-y border-[#E8DFC9] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-[#E0D5C1] bg-white">
                <FoodVisual
                  type={featuredProduct.visualType}
                  imageSrc="/images/fresh_tortellini.jpg"
                  aspect="4:3"
                  className="w-full"
                />
              </div>
              <div className="absolute top-4 left-4 bg-[#C94F3D] text-white px-3 py-1 rounded-sm text-xs font-semibold tracking-wider uppercase shadow-xs">
                Featured Culinary Pick
              </div>
            </div>

            {/* Editorial Story Column */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
                Good Things Are Coming to the Table
              </span>

              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#252721]">
                {featuredProduct.name}
              </h2>

              <p className="text-sm sm:text-base text-[#524B3D] leading-relaxed">
                {featuredProduct.description}
              </p>

              {/* Verified Ingredient Note */}
              <div className="bg-white p-4 rounded-lg border border-[#E8DFC9] space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#596746]">
                  <Sparkles className="w-4 h-4 text-[#C94F3D]" />
                  <span>Fresh Local Sourcing:</span>
                </div>
                <p className="text-xs text-[#736B5C] leading-relaxed">
                  Crafted daily in East Tamaki with 100% durum semolina and free-range New Zealand whole eggs. Ready in just 3 to 4 minutes.
                </p>
              </div>

              {/* Serving Suggestion */}
              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#252721]">
                  Serving Suggestion
                </p>
                <p className="text-xs text-[#736B5C] mt-1">
                  {featuredProduct.servingSuggestions}
                </p>
              </div>

              {/* Action */}
              <div className="flex items-center gap-4 pt-3">
                <button
                  onClick={() => onNavigate('product-detail', { productId: featuredProduct.id, categorySlug: featuredProduct.categorySlug })}
                  className="px-5 py-2.5 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md transition-colors flex items-center gap-2"
                >
                  <span>Explore Product Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onNavigate('recipe-detail', { recipeId: 'r-tortellini-sage-butter' })}
                  className="text-xs font-semibold text-[#596746] hover:text-[#C94F3D] transition-colors"
                >
                  View Sage Butter Recipe →
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION E: RECIPE DISCOVERY — Culinary Magazine Collage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
              The Kitchen Journal
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#252721] mt-2">
              What's Cooking Today?
            </h2>
            <p className="text-sm text-[#736B5C] mt-2 max-w-xl">
              Authentic recipes created for relaxed weeknights, slow weekend baking, and joyful sharing platters with friends.
            </p>
          </div>

          <button
            onClick={() => onNavigate('recipes')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#C94F3D] hover:underline"
          >
            <span>View All Journal Recipes</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Magazine Collage (1 Large Feature + 2 Supporting) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RecipeCard
            recipe={featuredRecipes[0]}
            featured={true}
            onSelect={(r) => onNavigate('recipe-detail', { recipeId: r.id })}
          />
          <RecipeCard
            recipe={featuredRecipes[1]}
            onSelect={(r) => onNavigate('recipe-detail', { recipeId: r.id })}
          />
          <RecipeCard
            recipe={featuredRecipes[2]}
            onSelect={(r) => onNavigate('recipe-detail', { recipeId: r.id })}
          />
        </div>
      </section>

      {/* SECTION F: FROM PANTRY TO PLATE — Interactive Meal Combiner */}
      <section className="bg-[#FAF6EE] border-y border-[#E8DFC9] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
              Practical Kitchen Inspiration
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#252721] mt-2">
              One Pantry. So Many Possibilities.
            </h2>
            <p className="text-sm text-[#736B5C] mt-2">
              Select your cooking occasion to discover harmonised product pairings and verified recipes.
            </p>

            {/* Occasion Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {[
                { id: 'pasta', label: 'Fresh Pasta & Sauces' },
                { id: 'quick', label: '15-Minute Dinners' },
                { id: 'sharing', label: 'Antipasto & Sharing' },
                { id: 'pantry', label: 'Tuscan Pantry Feast' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedMealVibe(tab.id as any)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full transition-all ${
                    selectedMealVibe === tab.id
                      ? 'bg-[#252721] text-white'
                      : 'bg-white text-[#252721] border border-[#E0D5C1] hover:bg-[#F2ECE0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Combination Panel */}
          <div className="bg-white rounded-xl border border-[#E8DFC9] p-6 sm:p-8 max-w-4xl mx-auto shadow-xs">
            {selectedMealVibe === 'pasta' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/fresh_fettuccine.jpg" alt="Fresh Egg Fettuccine" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#C94F3D]">Step 1: The Pasta</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Fresh Egg Fettuccine</p>
                  <p className="text-xs text-[#736B5C] mt-0.5">Bronze-extruded ribbons</p>
                </div>
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/napolitana_sauce.jpg" alt="Rich Napolitana Sauce" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#C94F3D]">Step 2: The Sauce</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Rich Napolitana Sauce</p>
                  <p className="text-xs text-[#736B5C] mt-0.5">Slow-simmered vine tomatoes</p>
                </div>
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/fresh_tortellini.jpg" alt="Stracciatella Fettuccine" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#596746]">Step 3: The Result</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Stracciatella Fettuccine</p>
                  <button
                    onClick={() => onNavigate('recipe-detail', { recipeId: 'r-fettuccine-napolitana' })}
                    className="mt-2 text-xs font-bold text-[#C94F3D] hover:underline block mx-auto"
                  >
                    View Recipe →
                  </button>
                </div>
              </div>
            )}

            {selectedMealVibe === 'quick' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/potato_gnocchi.jpg" alt="Potato Gnocchi" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#C94F3D]">Step 1: The Gnocchi</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Potato Gnocchi</p>
                  <p className="text-xs text-[#736B5C] mt-0.5">Pan-fry for crispy crust</p>
                </div>
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/basil_pesto.jpg" alt="Traditional Basil Pesto" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#C94F3D]">Step 2: The Aromatic</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Traditional Basil Pesto</p>
                  <p className="text-xs text-[#736B5C] mt-0.5">Sweet basil & pine nuts</p>
                </div>
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/potato_gnocchi.jpg" alt="Crispy Pesto Gnocchi" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#596746]">Step 3: 15-Min Dinner</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Crispy Pesto Gnocchi</p>
                  <button
                    onClick={() => onNavigate('recipe-detail', { recipeId: 'r-gnocchi-pesto-spinach' })}
                    className="mt-2 text-xs font-bold text-[#C94F3D] hover:underline block mx-auto"
                  >
                    View Recipe →
                  </button>
                </div>
              </div>
            )}

            {selectedMealVibe === 'sharing' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/stuffed_peppers.jpg" alt="Stuffed Baby Peppers" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#C94F3D]">Delicacy 1</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Stuffed Baby Peppers</p>
                  <p className="text-xs text-[#736B5C] mt-0.5">Filled by hand with Greek feta</p>
                </div>
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/kalamata_olives.jpg" alt="Kalamata Olives" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#C94F3D]">Delicacy 2</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Kalamata Olives EVOO</p>
                  <p className="text-xs text-[#736B5C] mt-0.5">Naturally cured in Greek oil</p>
                </div>
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/antipasto_board.jpg" alt="Antipasto Platter" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#596746]">Grazing Board</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Antipasto Feast</p>
                  <button
                    onClick={() => onNavigate('recipe-detail', { recipeId: 'r-antipasto-grazing-board' })}
                    className="mt-2 text-xs font-bold text-[#C94F3D] hover:underline block mx-auto"
                  >
                    View Platter Guide →
                  </button>
                </div>
              </div>
            )}

            {selectedMealVibe === 'pantry' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/cannellini_beans.jpg" alt="Cannellini Beans" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#C94F3D]">Staple 1</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Cannellini Beans</p>
                  <p className="text-xs text-[#736B5C] mt-0.5">Organic tender white legumes</p>
                </div>
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/vine_tomatoes.jpg" alt="Chopped Tomatoes" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#C94F3D]">Staple 2</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Chopped Tomatoes</p>
                  <p className="text-xs text-[#736B5C] mt-0.5">Campania sun-ripened fruit</p>
                </div>
                <div className="text-center p-4 bg-[#FAF6EE] rounded-lg">
                  <img src="/images/rustic_focaccia.jpg" alt="Braised Beans on Toast" className="w-full h-28 object-cover rounded-md mb-3 shadow-2xs" />
                  <span className="text-[10px] uppercase font-bold text-[#596746]">Tuscan Classic</span>
                  <p className="font-editorial text-base font-bold text-[#252721] mt-1">Braised Beans on Toast</p>
                  <button
                    onClick={() => onNavigate('recipe-detail', { recipeId: 'r-braised-cannellini-tomatoes' })}
                    className="mt-2 text-xs font-bold text-[#C94F3D] hover:underline block mx-auto"
                  >
                    View Recipe →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION G: OUR STORY — Heritage Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
              Auckland Heritage Since 1980
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#252721]">
              Bringing Good Food to New Zealand Tables.
            </h2>
            <p className="text-sm text-[#524B3D] leading-relaxed">
              When Delmaine crafted its first batch of fresh pasta over forty years ago, authentic Mediterranean foods were a rarity in New Zealand supermarkets. We set out to change that by honouring centuries-old culinary craft with local New Zealand ingredients.
            </p>

            <div className="pt-2">
              <img
                src="/images/making_tortellini.jpg"
                alt="Crafting fresh tortellini by hand in Auckland"
                className="w-full h-52 object-cover rounded-xl border border-[#E8DFC9] shadow-xs"
              />
              <p className="text-[11px] text-[#736B5C] mt-1.5 italic">
                Pioneering authentic fresh filled pasta and Mediterranean antipasto in New Zealand since 1980.
              </p>
            </div>

            <button
              onClick={() => onNavigate('about')}
              className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#C94F3D] hover:underline"
            >
              <span>Explore Our Complete History</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 space-y-4 border-l-2 border-[#E8DFC9] pl-6 sm:pl-8">
            {COMPANY_MILESTONES.slice(0, 3).map((item) => (
              <div key={item.year} className="relative group">
                <span className="font-editorial text-xl font-bold text-[#C94F3D] block">
                  {item.year}
                </span>
                <h4 className="font-editorial text-base font-semibold text-[#252721] mt-0.5">
                  {item.title}
                </h4>
                <p className="text-xs text-[#736B5C] mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION H: BUSINESS & FOOD INDUSTRY SOLUTIONS (B2B) */}
      <section className="bg-[#252721] text-[#F7F1E6] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-bold tracking-widest uppercase text-[#E7C85A]">
                Commercial & Foodservice Capabilities
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F7F1E6]">
                Good Ideas. Made for the Food Industry.
              </h2>
              <p className="text-sm text-[#C4B9A3] leading-relaxed">
                Explore Delmaine's food industry capabilities, product development support, and contract packing solutions for New Zealand and international commercial partners.
              </p>
            </div>
            <div className="lg:col-span-4">
              <img
                src="/images/culinary_facility.jpg"
                alt="Auckland manufacturing plant"
                className="w-full h-36 object-cover rounded-xl border border-[#3E4237] opacity-90 shadow-md"
              />
            </div>
          </div>

          {/* Three Distinct B2B Pathways */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-[#30332B] p-6 rounded-xl border border-[#3E4237] flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#E7C85A] tracking-wider">
                  01. Manufacturing
                </span>
                <h3 className="font-editorial text-xl font-bold text-[#F7F1E6] mt-2">
                  Contract Packing & Private Label
                </h3>
                <p className="text-xs text-[#C4B9A3] mt-2.5 leading-relaxed">
                  Liquid, sauce, and pesto filling from retail pouches to 10kg pails. Fresh and IQF filled pasta manufacturing with modified atmosphere packaging.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#3E4237]">
                <button
                  onClick={() => onNavigate('industry')}
                  className="text-xs font-semibold text-[#E7C85A] hover:underline flex items-center gap-1.5"
                >
                  <span>Learn About Contract Packing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-[#30332B] p-6 rounded-xl border border-[#3E4237] flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#E7C85A] tracking-wider">
                  02. Formulation
                </span>
                <h3 className="font-editorial text-xl font-bold text-[#F7F1E6] mt-2">
                  Ingredient & Recipe Solutions
                </h3>
                <p className="text-xs text-[#C4B9A3] mt-2.5 leading-relaxed">
                  In-house culinary development kitchen to scale bespoke restaurant recipes, custom doughs, and proprietary sauce bases for multi-unit operators.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#3E4237]">
                <button
                  onClick={() => onNavigate('industry')}
                  className="text-xs font-semibold text-[#E7C85A] hover:underline flex items-center gap-1.5"
                >
                  <span>Culinary Formulation Support</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-[#30332B] p-6 rounded-xl border border-[#3E4237] flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#E7C85A] tracking-wider">
                  03. Bulk Supply
                </span>
                <h3 className="font-editorial text-xl font-bold text-[#F7F1E6] mt-2">
                  Industrial Food Solutions
                </h3>
                <p className="text-xs text-[#C4B9A3] mt-2.5 leading-relaxed">
                  Commercial foodservice formats including 2kg pouches, 10kg pails, and aseptic 1000L IBC tanks for national caterers, bakeries, and airlines.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#3E4237]">
                <button
                  onClick={() => onNavigate('industrial-products')}
                  className="text-xs font-semibold text-[#E7C85A] hover:underline flex items-center gap-1.5"
                >
                  <span>View Industrial Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#3E4237]">
            <div className="flex items-center gap-4 text-xs text-[#A69B88]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#596746]" />
                FSSC 22000 Certified Plant
              </span>
              <span aria-hidden="true">·</span>
              <span>HACCP & MPI Registered</span>
            </div>

            <button
              onClick={onOpenB2BModal}
              className="px-5 py-2.5 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md transition-colors"
            >
              Make a Commercial Enquiry
            </button>
          </div>

        </div>
      </section>

      {/* SECTION I: SUSTAINABILITY & RECYCLING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF6EE] rounded-2xl border border-[#E8DFC9] p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
                Packaging & Sourcing Stewardship
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#252721]">
                Better Choices Start With Better Information.
              </h2>
              <p className="text-sm text-[#524B3D] leading-relaxed">
                We believe in honest, practical sustainability. From transitioning our fresh pasta trays to 100% kerbside-recyclable PET to adopting Australasian Recycling Label (ARL) guidance, we help New Zealand consumers make the right disposal choices.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-white p-3 rounded-lg border border-[#E0D5C1]">
                  <p className="text-xs font-bold text-[#252721]">Recyclable Trays & Glass</p>
                  <p className="text-[11px] text-[#736B5C] mt-0.5">Pasta trays & olive jars rinse clean for standard kerbside collection.</p>
                </div>
                <div className="bg-white p-3 rounded-lg border border-[#E0D5C1]">
                  <p className="text-xs font-bold text-[#252721]">Free-Range NZ Eggs</p>
                  <p className="text-[11px] text-[#736B5C] mt-0.5">100% of eggs cracked for fresh pasta are locally sourced free-range.</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('sustainability')}
                  className="px-5 py-2.5 bg-[#596746] hover:bg-[#485438] text-white text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-2"
                >
                  <span>Read About Our Sustainability & ARL Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-56 h-56 rounded-full bg-[#EBE1CD] border-8 border-white shadow-md flex flex-col items-center justify-center p-6 text-center">
                <Recycle className="w-10 h-10 text-[#596746] mb-2" />
                <span className="font-editorial text-lg font-bold text-[#252721]">ARL Certified</span>
                <span className="text-[11px] text-[#736B5C] mt-1">Clear on-pack recycling instructions across all ranges</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION J: FINE FOOD CLUB INLINE FEATURE */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl border border-[#E8DFC9] p-8 sm:p-10 shadow-sm text-center">
          <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
            Delmaine Culinary Community
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#252721] mt-2">
            A Little More Goodness in Your Inbox.
          </h2>
          <p className="text-sm text-[#736B5C] mt-2 max-w-md mx-auto">
            Join thousands of Kiwi home cooks for seasonal recipe booklets, chef pantry tips, and opportunities to test new recipe batches before retail release.
          </p>

          {inlineSuccess ? (
            <div className="mt-6 p-4 bg-[#FAF6EE] rounded-lg border border-[#596746]/30 max-w-md mx-auto text-xs text-[#596746] font-medium flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#596746]" />
              <span>Thank you, {inlineName}! You're subscribed to the Fine Food Club.</span>
            </div>
          ) : (
            <form onSubmit={handleInlineSubscribe} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="text"
                required
                value={inlineName}
                onChange={(e) => setInlineName(e.target.value)}
                placeholder="First Name"
                className="text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3.5 py-2.5 text-[#252721] focus:outline-none focus:border-[#C94F3D] sm:w-1/3"
              />
              <input
                type="email"
                required
                value={inlineEmail}
                onChange={(e) => setInlineEmail(e.target.value)}
                placeholder="Your Email Address"
                className="text-xs bg-[#FAF6EE] border border-[#D5C9B3] rounded-md px-3.5 py-2.5 text-[#252721] focus:outline-none focus:border-[#C94F3D] flex-1"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                Join Free
              </button>
            </form>
          )}

          <p className="text-[11px] text-[#A69B88] mt-3">
            No spam, ever. Unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* SECTION K: FINAL DISCOVERY PANEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#EDE3D0] to-[#E5DAC4] rounded-2xl p-8 sm:p-14 border border-[#DACDB3] text-center space-y-6">
          <span className="text-xs font-bold tracking-widest uppercase text-[#596746]">
            The Journey Continues
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#252721]">
            Find Something Delicious.
          </h2>
          <p className="text-sm sm:text-base text-[#524B3D] max-w-lg mx-auto">
            Whether tonight calls for a quick 15-minute pasta dinner or a slow weekend feast, your Mediterranean pantry begins here.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('products')}
              className="px-6 py-3 bg-[#C94F3D] hover:bg-[#B33E2E] text-white text-xs font-semibold rounded-md transition-colors"
            >
              Explore Products
            </button>
            <button
              onClick={() => onNavigate('recipes')}
              className="px-6 py-3 bg-white hover:bg-[#FAF6EE] text-[#252721] border border-[#D5C8B2] text-xs font-semibold rounded-md transition-colors"
            >
              Discover Recipes
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 bg-[#596746] hover:bg-[#485438] text-white text-xs font-semibold rounded-md transition-colors"
            >
              Talk to Our Team
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
