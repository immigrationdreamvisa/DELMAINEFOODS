import React from 'react';
import { ArrowRight, Clock, Users } from 'lucide-react';
import { Recipe } from '../types';
import { FoodVisual } from './FoodVisual';

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: (recipe: Recipe) => void;
  featured?: boolean;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSelect, featured }) => {
  return (
    <article
      onClick={() => onSelect(recipe)}
      className={`group cursor-pointer bg-white rounded-lg border border-[#E8DFC9] overflow-hidden flex flex-col justify-between hover:border-[#C94F3D]/50 hover:shadow-md transition-all duration-200 ${
        featured ? 'md:col-span-2 md:grid md:grid-cols-2 md:items-stretch' : ''
      }`}
    >
      {/* Recipe Visual */}
      <div className="relative overflow-hidden bg-[#FAF6EE] h-full min-h-[220px]">
        <FoodVisual
          type={recipe.visualType}
          imageSrc={recipe.imageSrc}
          aspect={featured ? '16:9' : '4:3'}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
        />

        <div className="absolute bottom-2.5 left-2.5 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] font-semibold text-[#252721] border border-black/5 flex items-center gap-1.5">
          <Clock className="w-3 h-3 text-[#C94F3D]" />
          <span>{recipe.prepMinutes + recipe.cookMinutes} mins total</span>
        </div>
      </div>

      {/* Recipe Info */}
      <div className="p-5 sm:p-6 flex flex-col justify-between">
        <div>
          {/* Metadata line with typographic separators (NO PILLS) */}
          <div className="flex items-center gap-1.5 text-xs text-[#596746] font-medium mb-1.5">
            <span>{recipe.theme}</span>
            <span aria-hidden="true">·</span>
            <span>Serves {recipe.servings}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.difficulty}</span>
          </div>

          <h3 className={`font-editorial font-bold text-[#252721] group-hover:text-[#C94F3D] transition-colors leading-snug ${
            featured ? 'text-xl sm:text-2xl' : 'text-lg'
          }`}>
            {recipe.title}
          </h3>

          <p className="text-xs text-[#736B5C] mt-2 line-clamp-3 leading-relaxed">
            {recipe.subtitle}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F2ECE0] flex items-center justify-between">
          <span className="text-[11px] text-[#8C8271]">
            {recipe.ingredients[0]?.items.length} seasonal ingredients
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C94F3D] group-hover:translate-x-0.5 transition-transform">
            <span>Read Journal Recipe</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};
