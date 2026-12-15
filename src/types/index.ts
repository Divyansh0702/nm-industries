// ============================================
// NM Industries — Shared TypeScript Types
// ============================================

/** Navigation link item */
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

/** Generic metadata for pages */
export interface PageMeta {
  title: string;
  description: string;
}

/** Reusable component size variants */
export type Size = "sm" | "md" | "lg" | "xl";

/** Component visual variants */
export type Variant = "primary" | "secondary" | "outline" | "accent" | "ghost";

/** Common props for section components */
export interface SectionProps {
  title: string;
  subtitle?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Product Category model */
export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  itemCount?: string;
  featured?: boolean;
}

/** Product Variant model (without fake pricing) */
export interface ProductVariant {
  size?: string;
  grit?: string;
  grade?: string;
  specification?: string;
  price?: number;
}

/** A product's category association */
export interface ProductCategoryReference {
  name: string;
  slug: string;
}

/** Central Product model */
export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: "Dura-Kut" | "Dura-Shine" | "PreAb";
  category: string;
  categorySlug: string;
  categories?: ProductCategoryReference[];
  description: string;
  shortDescription: string;
  image: string;
  featured: boolean;
  badge?: string;
  applications?: string[];
  productType?: string;
  specifications?: Record<string, string>;
  variants?: ProductVariant[];
}

/** Backward compatibility alias for homepage components */
export type ProductItem = Product;

/** Brand Product Category Item */
export interface BrandCategoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  badge?: string;
}

/** Brand model */
export interface BrandInfo {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  positioning: string;
  description: string;
  overview: string[];
  specialty: string[];
  heroImage: string;
  accentColor: string;
  categories: BrandCategoryItem[];
  applications: string[];
}

/** Industry model */
export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  applications: string[];
  iconName: string;
}

/** Value proposition model */
export interface ValueProposition {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

/** Product Expertise Item */
export interface ProductExpertiseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}
