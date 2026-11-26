import React, { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { PageId, ProductCategorySlug } from '../types';
import { PRODUCT_CATEGORIES } from '../data/products';

interface FooterProps {
  onNavigate: (page: PageId, extra?: { categorySlug?: ProductCategorySlug }) => void;
  onOpenClubModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenClubModal }) => {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleQuickSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim() && emailInput.includes('@')) {
      setSubscribed(true);
      setEmailInput('');
    }
  };

  return (
    <footer className="bg-[#252721] text-[#F7F1E6] pt-16 pb-12 border-t border-[#3A3C35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#3E4138]">
          
          {/* Col 1 & 2: Brand Story & Fine Food Club Newsletter */}
          <div className="lg:col-span-2 pr-0 lg:pr-8">
            <div className="flex items-center gap-3">
              <div className="bg-[#FAF6EE] p-2 rounded-lg">
                <img
                  src="/images/delmaine-logo.png"
                  alt="Delmaine Foods"
                  className="h-9 w-auto object-contain"
                />
              </div>
            </div>

            <p className="mt-4 text-xs text-[#C4B9A3] leading-relaxed max-w-md">
              Bringing the authentic warmth and culinary soul of the Mediterranean to New Zealand dining tables since 1980. Fresh pasta rolled daily in Auckland, slow-simmered sauces, authentic antipasto, and trusted food industry solutions.
            </p>

            {/* Newsletter Subscription Box */}
            <div className="mt-6 bg-[#30332B] p-4 rounded-lg border border-[#3E4237]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E7C85A]" />
                <h4 className="text-xs font-semibold tracking-wider uppercase text-[#E7C85A]">
                  The Fine Food Club
                </h4>
              </div>
              <p className="text-[11px] text-[#A69B88] mt-1">
                Seasonal recipes, kitchen notes, and exclusive culinary tasting trials directly to your inbox.
              </p>

              {subscribed ? (
                <div className="mt-3 flex items-center gap-2 text-xs text-[#E7C85A] bg-[#252721] p-2.5 rounded border border-[#E7C85A]/30">
                  <CheckCircle2 className="w-4 h-4 text-[#E7C85A]" />
                  <span>Welcome to the club! Check your inbox for our seasonal guide.</span>
                </div>
              ) : (
                <form onSubmit={handleQuickSubscribe} className="mt-3 flex gap-2">
                  <div className="relative flex-1">
                    <Mail className="w-3.5 h-3.5 text-[#A69B88] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="Enter your email"
                      required
                      className="w-full bg-[#252721] text-xs text-[#F7F1E6] pl-8 pr-3 py-2 rounded border border-[#484B3F] focus:outline-none focus:border-[#C94F3D]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 text-xs font-semibold text-white bg-[#C94F3D] rounded hover:bg-[#B33E2E] transition-colors whitespace-nowrap"
                  >
                    Join Free
                  </button>
                </form>
              )}
            </div>

            <div className="mt-4 flex items-center gap-3 text-[11px] text-[#A69B88]">
              <span>East Tamaki, Auckland</span>
              <span aria-hidden="true">·</span>
              <span>NZ Owned & Operated</span>
            </div>
          </div>

          {/* Col 3: Product Ranges */}
          <div>
            <h4 className="font-editorial text-sm font-semibold tracking-wide text-[#F7F1E6] mb-4">
              Our Ranges
            </h4>
            <ul className="space-y-2 text-xs text-[#C4B9A3]">
              {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <button
                    onClick={() => onNavigate('category', { categorySlug: cat.slug })}
                    className="hover:text-[#E7C85A] transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="text-[#E7C85A] hover:underline transition-colors font-medium mt-1 inline-flex items-center gap-1"
                >
                  <span>View All Categories</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Recipes & Company */}
          <div>
            <h4 className="font-editorial text-sm font-semibold tracking-wide text-[#F7F1E6] mb-4">
              Recipes & Story
            </h4>
            <ul className="space-y-2 text-xs text-[#C4B9A3]">
              <li>
                <button onClick={() => onNavigate('recipes')} className="hover:text-[#E7C85A] transition-colors">
                  Recipe Journal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-[#E7C85A] transition-colors">
                  Our Story & Heritage (1980)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('sustainability')} className="hover:text-[#E7C85A] transition-colors">
                  Sustainability & Recycling (ARL)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('careers')} className="hover:text-[#E7C85A] transition-colors">
                  Careers at Delmaine
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('verify-offer')} className="hover:text-[#E7C85A] transition-colors text-[#E7C85A]/90">
                  Verify Offer Letter
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#E7C85A] transition-colors">
                  Contact & Support
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Food Industry B2B & Quality */}
          <div>
            <h4 className="font-editorial text-sm font-semibold tracking-wide text-[#F7F1E6] mb-4">
              Industry Solutions
            </h4>
            <ul className="space-y-2 text-xs text-[#C4B9A3]">
              <li>
                <button onClick={() => onNavigate('industry')} className="hover:text-[#E7C85A] transition-colors">
                  Contract Packing & Co-Man
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('industry')} className="hover:text-[#E7C85A] transition-colors">
                  Private Label Formulation
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('industrial-products')} className="hover:text-[#E7C85A] transition-colors">
                  Foodservice Bulk (2kg–10kg)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('industrial-products')} className="hover:text-[#E7C85A] transition-colors">
                  Industrial Aseptic (IBC Tanks)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#E7C85A] transition-colors text-[#E7C85A]">
                  Commercial Spec Enquiries →
                </button>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-[#3A3C35] text-[11px] text-[#A69B88]">
              <p className="font-semibold text-[#F7F1E6]">Quality Certifications</p>
              <p className="mt-1">FSSC 22000 · HACCP · MPI Registered Exporter</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Address, Legal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#A69B88]">
          <div className="text-center md:text-left">
            <p>© {new Date().getFullYear()} Delmaine Fine Foods Limited. All rights reserved.</p>
            <p className="text-[11px] text-[#8C8271] mt-0.5">
              7 Stonedon Drive, East Tamaki, Auckland 2013, New Zealand · Phone: +64 9 274 8798
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px]">
            <button onClick={() => onNavigate('about')} className="hover:text-[#F7F1E6]">
              Quality Guarantee
            </button>
            <span aria-hidden="true">·</span>
            <button onClick={() => onNavigate('sustainability')} className="hover:text-[#F7F1E6]">
              Packaging Policy
            </button>
            <span aria-hidden="true">·</span>
            <button onClick={() => onNavigate('contact')} className="hover:text-[#F7F1E6]">
              Wholesale Enquiries
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
