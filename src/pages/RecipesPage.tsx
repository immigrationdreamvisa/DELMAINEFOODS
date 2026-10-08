import React, { useState, useMemo } from 'react';
import { Search, Clock, Users, ArrowRight, BookOpen, Utensils } from 'lucide-react';
import { PageId, Recipe } from '../types';
import { RECIPES } from '../data/recipes';
import { RecipeCard } from '../components/RecipeCard';

interface RecipesPageProps {
  onNavigate: (page: PageId, extra?: { recipeId?: string }) => void;
}

export const RecipesPage: React.FC<RecipesPageProps> = ({ onNavigate }) => {
  const [selectedTheme, setSelectedTheme] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState<string>('all');

  const themes = ['all', 'Pasta & Sauces', 'Quick Weekday', 'Antipasto & Sharing', 'Slow Weekend', 'Pantry Feast'];

  const filteredRecipes = useMemo(() => {
    return RECIPES.filter((recipe) => {
      // Theme match
      if (selectedTheme !== 'all' && recipe.theme !== selectedTheme) {
        return false;
      }
      // Time match
      const totalTime = recipe.prepMinutes + recipe.cookMinutes;
      if (timeFilter === 'under20' && totalTime > 20) return false;
      if (timeFilter === 'under35' && totalTime > 35) return false;

      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = recipe.title.toLowerCase().includes(q);
        const matchesSub = recipe.subtitle.toLowerCase().includes(q);
        const matchesIntro = recipe.intro.toLowerCase().includes(q);
        const matchesIng = recipe.ingredients.some((sec) =>
          sec.items.some((item) => item.name.toLowerCase().includes(q))
        );
        if (!matchesTitle && !matchesSub && !matchesIntro && !matchesIng) {
          return false;
        }
      }
      return true;
    });
  }, [selectedTheme, timeFilter, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-[#FAF6EE] border border-[#E8DFC9] rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto">
        <span className="text-xs font-bold tracking-widest uppercase text-[#C94F3D]">
          The Delmaine Kitchen Journal
        </span>
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#252721] mt-2">
          Recipes, Inspiration & Table Stories
        </h1>
        <p className="text-sm sm:text-base text-[#736B5C] mt-3 max-w-2xl mx-auto leading-relaxed">
          Tested in our Auckland culinary kitchen. Simple, tactile, flavour-forward recipes connecting pantry staples with fresh Mediterranean dining.
        </p>

        {/* Search Input */}
        <div className="mt-8 max-w-md mx-auto relative">
          <Search className="w-4 h-4 text-[#8C8271] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search recipes by ingredient (e.g. tortellini, sage, olives)..."
            className="w-full bg-white text-xs sm:text-sm pl-10 pr-4 py-3 rounded-full border border-[#D5C8B2] focus:outline-none focus:border-[#C94F3D] shadow-2xs"
          />
        </div>
      </div>

      {/* Theme Filters (Segmented Functional Buttons) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {themes.map((theme) => (
            <button
              key={theme}
              onClick={() => setSelectedTheme(theme)}
              className={`px-4 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition-all ${
                selectedTheme === theme
                  ? 'bg-[#C94F3D] text-white shadow-xs'
                  : 'bg-white text-[#252721] border border-[#E0D5C1] hover:bg-[#FAF6EE]'
              }`}
            >
              {theme === 'all' ? `All Recipes (${RECIPES.length})` : theme}
            </button>
          ))}
        </div>

        {/* Cooking Time Filter */}
        <div className="flex items-center gap-2 text-xs pt-2 border-t border-[#E8DFC9]">
          <span className="text-[#736B5C] font-semibold mr-2 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#596746]" />
            Cook Time:
          </span>
          {[
            { id: 'all', label: 'Any Duration' },
            { id: 'under20', label: 'Under 20 Mins' },
            { id: 'under35', label: 'Under 35 Mins' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTimeFilter(t.id)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                timeFilter === t.id
                  ? 'bg-[#252721] text-white'
                  : 'bg-[#EDE5D6] text-[#252721] hover:bg-[#E0D5C1]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recipe Grid */}
      <div>
        <div className="flex items-center justify-between mb-6 text-xs text-[#736B5C]">
          <span>Showing {filteredRecipes.length} recipes in the journal</span>
        </div>

        {filteredRecipes.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-[#E8DFC9]">
            <BookOpen className="w-10 h-10 text-[#8C8271] mx-auto mb-3" />
            <h3 className="font-editorial text-xl font-bold text-[#252721]">
              No recipes matched your search criteria
            </h3>
            <p className="text-xs text-[#736B5C] mt-1 max-w-sm mx-auto">
              Try resetting your filters or searching for terms like "gnocchi", "pesto", or "beans".
            </p>
            <button
              onClick={() => {
                setSelectedTheme('all');
                setTimeFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 bg-[#C94F3D] text-white text-xs font-semibold rounded-md"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe, index) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                featured={index === 0 && selectedTheme === 'all' && !searchQuery}
                onSelect={(r) => onNavigate('recipe-detail', { recipeId: r.id })}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
