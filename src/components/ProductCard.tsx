import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { FoodVisual } from './FoodVisual';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onViewCategory?: (categorySlug: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, onViewCategory }) => {
  return (
    <div
      onClick={() => onSelect(product)}
      className="group cursor-pointer bg-white rounded-lg border border-[#E8DFC9] overflow-hidden flex flex-col justify-between hover:border-[#C94F3D]/40 hover:shadow-md transition-all duration-200"
    >
      <div>
        {/* Visual Showcase */}
        <div className="relative overflow-hidden bg-[#FAF6EE]">
          <FoodVisual
            type={product.visualType}
            imageSrc={product.imageSrc}
            aspect="4:3"
            className="group-hover:scale-[1.02] transition-transform duration-300"
          />

          {/* Clean unboxed origin/pack label on top */}
          <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] font-medium text-[#252721] border border-black/5">
            {product.packSize}
          </div>

          {product.badge && (
            <div className="absolute top-2.5 left-2.5 bg-[#C94F3D] text-white px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase">
              {product.badge}
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-4 sm:p-5">
          {/* Metadata line with typographic separators (NO PILLS) */}
          <div className="flex items-center gap-1.5 text-xs text-[#596746] font-medium mb-1.5">
            <span>{product.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.origin.split(',')[0]}</span>
          </div>

          <h3 className="font-editorial text-lg font-bold text-[#252721] group-hover:text-[#C94F3D] transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-xs text-[#736B5C] mt-2 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-4 sm:px-5 pb-4 pt-0 flex items-center justify-between border-t border-[#F2ECE0] mt-2 pt-3">
        <span className="text-[11px] text-[#8C8271] font-medium truncate max-w-[170px]">
          {product.retailers.slice(0, 2).join(', ')}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C94F3D] group-hover:translate-x-0.5 transition-transform">
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
};
