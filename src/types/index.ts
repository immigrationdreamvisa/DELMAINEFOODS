export type PageId =
  | 'home'
  | 'products'
  | 'category'
  | 'product-detail'
  | 'recipes'
  | 'recipe-detail'
  | 'about'
  | 'industry'
  | 'industrial-products'
  | 'sustainability'
  | 'careers'
  | 'verify-offer'
  | 'contact';

export type ProductCategorySlug =
  | 'fresh-pasta'
  | 'fresh-sauces'
  | 'pesto'
  | 'dips'
  | 'tinned-beans'
  | 'tinned-tomatoes'
  | 'fresh-antipasto'
  | 'pickles-peppers'
  | 'olives'
  | 'condiments-vinegars'
  | 'pantry-toppings'
  | 'foodservice-industrial';

export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  tagline: string;
  description: string;
  themeColor: string; // e.g. '#C94F3D', '#596746', '#B96C4C'
  accentText: string;
  iconName: string;
  visualType: 'pasta' | 'sauce' | 'pesto' | 'dip' | 'beans' | 'tomatoes' | 'antipasto' | 'pickles' | 'olives' | 'oil' | 'pantry' | 'bulk';
  imageSrc?: string;
  itemCount: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: ProductCategorySlug;
  categoryName: string;
  packSize: string;
  tagline: string;
  description: string;
  ingredients: string[];
  allergens: string[];
  dietary: ('Vegetarian' | 'Gluten Free' | 'Dairy Free' | 'Vegan' | 'Egg Free')[];
  origin: string;
  storage: string;
  servingSuggestions: string;
  pairedRecipeIds: string[];
  retailers: string[];
  visualType: 'pasta' | 'sauce' | 'pesto' | 'dip' | 'beans' | 'tomatoes' | 'antipasto' | 'pickles' | 'olives' | 'oil' | 'pantry' | 'bulk';
  accentColor: string;
  badge?: string;
  imageSrc?: string;
}

export interface RecipeIngredient {
  name: string;
  amount: number;
  unit: string;
  note?: string;
  isDelmaineProduct?: boolean;
  productId?: string;
}

export interface RecipeStep {
  stepNumber: number;
  title: string;
  instruction: string;
  tip?: string;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Culinary Project';
  theme: 'Quick Weekday' | 'Pasta & Sauces' | 'Antipasto & Sharing' | 'Slow Weekend' | 'Pantry Feast';
  intro: string;
  ingredients: {
    sectionTitle?: string;
    items: RecipeIngredient[];
  }[];
  steps: RecipeStep[];
  pairedProductIds: string[];
  chefTip: string;
  visualType: 'pasta' | 'sauce' | 'pesto' | 'dip' | 'beans' | 'tomatoes' | 'antipasto' | 'pickles' | 'olives' | 'oil' | 'pantry' | 'bulk';
  accentColor: string;
  featured?: boolean;
  imageSrc?: string;
}

export interface CompanyMilestone {
  year: string;
  title: string;
  description: string;
  location: string;
}

export interface IndustrialProductItem {
  id: string;
  name: string;
  code: string;
  category: string;
  formats: string[];
  shelfLife: string;
  applications: string[];
  storage: string;
  origin: string;
}
