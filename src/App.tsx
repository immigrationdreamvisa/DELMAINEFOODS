import React, { useState, useEffect } from 'react';
import { PageId, ProductCategorySlug } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { FineFoodClubModal } from './components/FineFoodClubModal';
import { B2BEnquiryModal } from './components/B2BEnquiryModal';

// Pages
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { RecipesPage } from './pages/RecipesPage';
import { RecipeDetailPage } from './pages/RecipeDetailPage';
import { AboutPage } from './pages/AboutPage';
import { IndustryPage } from './pages/IndustryPage';
import { IndustrialProductsPage } from './pages/IndustrialProductsPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<ProductCategorySlug>('fresh-pasta');
  const [selectedProductId, setSelectedProductId] = useState<string>('p-spinach-ricotta-tortellini');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>('r-tortellini-sage-butter');

  // Modals
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isClubModalOpen, setIsClubModalOpen] = useState(false);
  const [isB2BModalOpen, setIsB2BModalOpen] = useState(false);

  // Synchronise hash on load and popstate
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (!hash) {
        setCurrentPage('home');
        return;
      }

      const parts = hash.split('/');
      const primary = parts[0] as PageId;

      if (primary === 'category' && parts[1]) {
        setSelectedCategorySlug(parts[1] as ProductCategorySlug);
        setCurrentPage('category');
      } else if (primary === 'product-detail' && parts[1]) {
        setSelectedProductId(parts[1]);
        setCurrentPage('product-detail');
      } else if (primary === 'recipe-detail' && parts[1]) {
        setSelectedRecipeId(parts[1]);
        setCurrentPage('recipe-detail');
      } else if (
        [
          'home',
          'products',
          'category',
          'product-detail',
          'recipes',
          'recipe-detail',
          'about',
          'industry',
          'industrial-products',
          'sustainability',
          'careers',
          'verify-offer',
          'contact'
        ].includes(primary)
      ) {
        setCurrentPage(primary);
      }
    };

    handleHashChange();
    window.addEventListener('popstate', handleHashChange);
    return () => window.removeEventListener('popstate', handleHashChange);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigate = (
    page: PageId,
    extra?: { categorySlug?: ProductCategorySlug; productId?: string; recipeId?: string }
  ) => {
    if (extra?.categorySlug) setSelectedCategorySlug(extra.categorySlug);
    if (extra?.productId) setSelectedProductId(extra.productId);
    if (extra?.recipeId) setSelectedRecipeId(extra.recipeId);

    setCurrentPage(page);

    // Update URL hash without reload
    let newHash = `#/${page}`;
    if (page === 'category' && extra?.categorySlug) {
      newHash = `#/category/${extra.categorySlug}`;
    } else if (page === 'product-detail' && extra?.productId) {
      newHash = `#/product-detail/${extra.productId}`;
    } else if (page === 'recipe-detail' && extra?.recipeId) {
      newHash = `#/recipe-detail/${extra.recipeId}`;
    }

    window.history.pushState(null, '', newHash);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E6] text-[#252721] selection:bg-[#C94F3D] selection:text-white">
      
      {/* Top Header */}
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenClubModal={() => setIsClubModalOpen(true)}
        onOpenB2BModal={() => setIsB2BModalOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenClubModal={() => setIsClubModalOpen(true)}
            onOpenB2BModal={() => setIsB2BModalOpen(true)}
          />
        )}

        {currentPage === 'products' && (
          <ProductsPage
            initialCategory={selectedCategorySlug}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'category' && (
          <CategoryPage
            categorySlug={selectedCategorySlug}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'product-detail' && (
          <ProductDetailPage
            productId={selectedProductId}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'recipes' && (
          <RecipesPage
            onNavigate={navigate}
          />
        )}

        {currentPage === 'recipe-detail' && (
          <RecipeDetailPage
            recipeId={selectedRecipeId}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={navigate}
            onOpenB2BModal={() => setIsB2BModalOpen(true)}
          />
        )}

        {currentPage === 'industry' && (
          <IndustryPage
            onNavigate={navigate}
            onOpenB2BModal={() => setIsB2BModalOpen(true)}
          />
        )}

        {currentPage === 'industrial-products' && (
          <IndustrialProductsPage
            onNavigate={navigate}
            onOpenB2BModal={() => setIsB2BModalOpen(true)}
          />
        )}

        {currentPage === 'sustainability' && (
          <SustainabilityPage
            onNavigate={navigate}
          />
        )}

        {currentPage === 'careers' && (
          <CareersPage
            onNavigate={navigate}
            initialTab="overview"
          />
        )}

        {currentPage === 'verify-offer' && (
          <CareersPage
            onNavigate={navigate}
            initialTab="verify"
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={navigate}
            onOpenB2BModal={() => setIsB2BModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={navigate}
        onOpenClubModal={() => setIsClubModalOpen(true)}
      />

      {/* Global Interactive Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={navigate}
      />

      <FineFoodClubModal
        isOpen={isClubModalOpen}
        onClose={() => setIsClubModalOpen(false)}
      />

      <B2BEnquiryModal
        isOpen={isB2BModalOpen}
        onClose={() => setIsB2BModalOpen(false)}
      />

    </div>
  );
}
