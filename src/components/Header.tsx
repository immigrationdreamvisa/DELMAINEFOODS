import React, { useState, useEffect } from 'react';
import { Search, Menu, X, ChevronDown, Sparkles, Building2 } from 'lucide-react';
import { PageId, ProductCategorySlug } from '../types';
import { PRODUCT_CATEGORIES } from '../data/products';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, extra?: { categorySlug?: ProductCategorySlug; productId?: string; recipeId?: string }) => void;
  onOpenSearch: () => void;
  onOpenClubModal: () => void;
  onOpenB2BModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenSearch,
  onOpenClubModal,
  onOpenB2BModal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 border-b ${
        isScrolled
          ? 'bg-[#F7F1E6]/95 backdrop-blur-md shadow-xs border-[#E4DAC6] py-3'
          : 'bg-[#F7F1E6] border-[#EDE3CF] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Zone 1: Official Brand Logo (Downloaded locally from official CDN) */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-[#C94F3D] rounded-sm group transition-transform"
            aria-label="Delmaine Foods Home"
          >
            <img
              src="/images/delmaine-logo.png"
              alt="Delmaine Foods - Fine Mediterranean Foods Est. 1980"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </button>

          {/* Zone 2: Navigation Links (Clean text, 4-6 links) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#252721]/80">
            {/* Products with refined mega-menu */}
            <div
              className="relative"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button
                onClick={() => onNavigate('products')}
                className={`flex items-center gap-1.5 py-2 transition-colors hover:text-[#C94F3D] ${
                  currentPage === 'products' || currentPage === 'category' ? 'text-[#C94F3D] font-semibold' : ''
                }`}
                aria-expanded={megaMenuOpen}
              >
                <span>Our Products</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${megaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega-Menu Panel */}
              {megaMenuOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[720px] bg-[#FAF6EE] border border-[#E4DAC6] shadow-xl rounded-lg p-6 grid grid-cols-3 gap-6 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="col-span-2 grid grid-cols-2 gap-3">
                    {PRODUCT_CATEGORIES.slice(0, 8).map((cat) => (
                      <button
                        key={cat.slug}
                        onClick={() => {
                          setMegaMenuOpen(false);
                          onNavigate('category', { categorySlug: cat.slug });
                        }}
                        className="text-left p-2.5 rounded-md hover:bg-white/80 transition-colors group/item"
                      >
                        <p className="text-xs font-semibold text-[#252721] group-hover/item:text-[#C94F3D] transition-colors">
                          {cat.name}
                        </p>
                        <p className="text-[11px] text-[#596746] truncate mt-0.5">
                          {cat.accentText}
                        </p>
                      </button>
                    ))}
                  </div>

                  {/* Mega Menu Editorial Feature */}
                  <div className="bg-[#EFE7D8] rounded-md p-3.5 flex flex-col justify-between border border-[#E1D4BD] overflow-hidden">
                    <div>
                      <div className="h-20 rounded overflow-hidden mb-2.5 border border-[#D5C8B2]">
                        <img
                          src="/images/making_tortellini.jpg"
                          alt="Fresh pasta craft in Auckland"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#C94F3D]">
                        Culinary Highlight
                      </span>
                      <h4 className="font-editorial text-base font-semibold text-[#252721] mt-0.5">
                        Fresh Filled Pasta
                      </h4>
                      <p className="text-[11px] text-[#252721]/70 mt-1 leading-relaxed">
                        Rolled daily in Auckland with NZ free-range eggs and Italian durum semolina.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setMegaMenuOpen(false);
                        onNavigate('products');
                      }}
                      className="text-xs font-semibold text-[#C94F3D] hover:underline mt-2.5 text-left"
                    >
                      Browse All 12 Categories →
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => onNavigate('recipes')}
              className={`py-2 transition-colors hover:text-[#C94F3D] ${
                currentPage === 'recipes' || currentPage === 'recipe-detail' ? 'text-[#C94F3D] font-semibold' : ''
              }`}
            >
              Recipes & Journal
            </button>

            <button
              onClick={() => onNavigate('about')}
              className={`py-2 transition-colors hover:text-[#C94F3D] ${
                currentPage === 'about' ? 'text-[#C94F3D] font-semibold' : ''
              }`}
            >
              Our Story
            </button>

            <button
              onClick={() => onNavigate('industry')}
              className={`py-2 transition-colors hover:text-[#C94F3D] ${
                currentPage === 'industry' || currentPage === 'industrial-products' ? 'text-[#C94F3D] font-semibold' : ''
              }`}
            >
              Food Industry Solutions
            </button>

            <button
              onClick={() => onNavigate('sustainability')}
              className={`py-2 transition-colors hover:text-[#C94F3D] ${
                currentPage === 'sustainability' ? 'text-[#C94F3D] font-semibold' : ''
              }`}
            >
              Sustainability
            </button>
          </nav>

          {/* Zone 3: Actions (Search, Fine Food Club, Business CTA) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#252721]/70 hover:text-[#252721] hover:bg-[#EFE7D8] rounded-full transition-colors"
              aria-label="Search products and recipes"
              title="Search (Ctrl + K)"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Fine Food Club button */}
            <button
              onClick={onOpenClubModal}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#596746] border border-[#596746]/40 rounded-md hover:bg-[#596746] hover:text-white transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C94F3D]" />
              <span>Fine Food Club</span>
            </button>

            {/* Business Enquiry CTA */}
            <button
              onClick={onOpenB2BModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#C94F3D] rounded-md hover:bg-[#B33E2E] shadow-2xs transition-colors whitespace-nowrap"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Commercial Enquiry</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#252721] rounded-md hover:bg-[#EFE7D8] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF6EE] border-b border-[#E4DAC6] px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col gap-1 text-sm font-medium text-[#252721]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('home');
              }}
              className={`text-left py-2 px-3 rounded-md hover:bg-[#EFE7D8] ${currentPage === 'home' ? 'text-[#C94F3D] font-bold bg-[#EFE7D8]/50' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('products');
              }}
              className={`text-left py-2 px-3 rounded-md hover:bg-[#EFE7D8] ${currentPage === 'products' ? 'text-[#C94F3D] font-bold bg-[#EFE7D8]/50' : ''}`}
            >
              Our Products (All 12 Ranges)
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('recipes');
              }}
              className={`text-left py-2 px-3 rounded-md hover:bg-[#EFE7D8] ${currentPage === 'recipes' ? 'text-[#C94F3D] font-bold bg-[#EFE7D8]/50' : ''}`}
            >
              Recipes & Culinary Journal
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('about');
              }}
              className={`text-left py-2 px-3 rounded-md hover:bg-[#EFE7D8] ${currentPage === 'about' ? 'text-[#C94F3D] font-bold bg-[#EFE7D8]/50' : ''}`}
            >
              Our Story & Heritage (Est. 1980)
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('industry');
              }}
              className={`text-left py-2 px-3 rounded-md hover:bg-[#EFE7D8] ${currentPage === 'industry' ? 'text-[#C94F3D] font-bold bg-[#EFE7D8]/50' : ''}`}
            >
              Food Industry & Contract Packing
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('industrial-products');
              }}
              className={`text-left py-2 px-3 rounded-md hover:bg-[#EFE7D8] ${currentPage === 'industrial-products' ? 'text-[#C94F3D] font-bold bg-[#EFE7D8]/50' : ''}`}
            >
              Industrial Bulk Formats & Specs
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('sustainability');
              }}
              className={`text-left py-2 px-3 rounded-md hover:bg-[#EFE7D8] ${currentPage === 'sustainability' ? 'text-[#C94F3D] font-bold bg-[#EFE7D8]/50' : ''}`}
            >
              Sustainability & ARL Recycling
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('careers');
              }}
              className={`text-left py-2 px-3 rounded-md hover:bg-[#EFE7D8] ${currentPage === 'careers' ? 'text-[#C94F3D] font-bold bg-[#EFE7D8]/50' : ''}`}
            >
              Careers at Delmaine
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contact');
              }}
              className={`text-left py-2 px-3 rounded-md hover:bg-[#EFE7D8] ${currentPage === 'contact' ? 'text-[#C94F3D] font-bold bg-[#EFE7D8]/50' : ''}`}
            >
              Contact & Auckland Headquarters
            </button>

            <div className="pt-3 mt-2 border-t border-[#E4DAC6] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenClubModal();
                }}
                className="w-full text-center py-2 text-xs font-semibold text-[#596746] border border-[#596746] rounded-md"
              >
                Join Fine Food Club
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenB2BModal();
                }}
                className="w-full text-center py-2 text-xs font-semibold text-white bg-[#C94F3D] rounded-md"
              >
                Commercial Enquiry
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
