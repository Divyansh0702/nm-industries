"use client";

import { useState, useMemo } from "react";
import { Filter, SlidersHorizontal, ArrowUpDown, X } from "lucide-react";
import type { Product, ProductCategory } from "@/types";
import { ProductSearchBar } from "./product-search-bar";
import { ProductFilterSidebar } from "./product-filter-sidebar";
import { CatalogueProductCard } from "./catalogue-product-card";
import { CatalogueCategoryBar } from "./catalogue-category-bar";
import { EmptyState } from "./empty-state";
import { Button } from "@/components/ui/button";

interface ProductCatalogueViewProps {
  initialProducts: Product[];
  categories: ProductCategory[];
  initialCategory?: string;
  initialBrand?: string;
  title?: string;
  description?: string;
}

type SortOption = "featured" | "name-asc" | "name-desc";

export function ProductCatalogueView({
  initialProducts,
  categories,
  initialCategory = "",
  initialBrand = "",
  title,
  description,
}: ProductCatalogueViewProps) {
  // State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Active filters count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory) count++;
    if (selectedBrand) count++;
    if (searchQuery.trim()) count++;
    return count;
  }, [selectedCategory, selectedBrand, searchQuery]);

  // Filtered & Sorted products calculation
  const filteredProducts = useMemo(() => {
    return initialProducts
      .filter((product) => {
        // Category filter
        if (
          selectedCategory &&
          product.categorySlug !== selectedCategory &&
          !product.categories?.some(
            (category) => category.slug === selectedCategory
          )
        ) {
          return false;
        }

        // Brand filter
        if (
          selectedBrand &&
          product.brand.toLowerCase() !== selectedBrand.toLowerCase()
        ) {
          return false;
        }

        // Search query filter (matches name, brand, category, description, productType, applications)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = product.name.toLowerCase().includes(q);
          const matchBrand = product.brand.toLowerCase().includes(q);
          const matchCategory = [
            product.category,
            ...(product.categories?.map((category) => category.name) || []),
          ].some((category) => category.toLowerCase().includes(q));
          const matchDesc = product.description.toLowerCase().includes(q);
          const matchType = (product.productType || "").toLowerCase().includes(q);
          const matchApps = (product.applications || []).some((app) =>
            app.toLowerCase().includes(q)
          );

          if (!matchName && !matchBrand && !matchCategory && !matchDesc && !matchType && !matchApps) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "name-asc") {
          return a.name.localeCompare(b.name);
        }
        if (sortBy === "name-desc") {
          return b.name.localeCompare(a.name);
        }
        // "featured" default: featured items first, then alphabetical
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.name.localeCompare(b.name);
      });
  }, [initialProducts, selectedCategory, selectedBrand, searchQuery, sortBy]);

  // Reset helper
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedBrand("");
    setSortBy("featured");
  };

  return (
    <div className="w-full">
      {/* Top Search & Filter Bar */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1">
            <ProductSearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onClear={() => setSearchQuery("")}
              totalResults={filteredProducts.length}
            />
          </div>

          {/* Controls: Mobile Filter Toggle & Sort Select */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Mobile Filter Button */}
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden font-bold flex items-center gap-1.5"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </Button>

            {/* Sorting Select */}
            <div className="relative flex items-center">
              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <div className="relative">
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-xl border border-border bg-white px-3.5 py-3 text-xs sm:text-sm font-bold text-foreground shadow-xs appearance-none pr-9 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden cursor-pointer"
                >
                  <option value="featured">Sort: Featured First</option>
                  <option value="name-asc">Sort: Name (A–Z)</option>
                  <option value="name-desc">Sort: Name (Z–A)</option>
                </select>
                <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-text-muted pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Category Navigation Pills */}
        <div className="pt-2">
          <CatalogueCategoryBar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Active Filter Badges */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-semibold">
            <span className="text-text-muted">Active Filters:</span>

            {selectedCategory && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-primary font-bold">
                Category:{" "}
                {categories.find((c) => c.slug === selectedCategory)?.name ||
                  selectedCategory}
                <button
                  type="button"
                  onClick={() => setSelectedCategory("")}
                  className="hover:text-accent ml-1"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {selectedBrand && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-primary font-bold">
                Brand: {selectedBrand}
                <button
                  type="button"
                  onClick={() => setSelectedBrand("")}
                  className="hover:text-accent ml-1"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-3 py-1 text-accent font-bold">
                &ldquo;{searchQuery}&rdquo;
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="hover:text-accent-dark ml-1"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-bold text-accent hover:underline ml-2"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Main Layout: Sidebar Filters + Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-1 sticky top-24">
          <ProductFilterSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedBrand={selectedBrand}
            onSelectBrand={setSelectedBrand}
            onResetFilters={handleResetFilters}
            activeFilterCount={activeFilterCount}
          />
        </aside>

        {/* Mobile Filter Drawer */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-xs lg:hidden animate-fade-in">
            <div className="relative ml-auto h-full w-full max-w-xs bg-white p-6 shadow-2xl overflow-y-auto animate-slide-down">
              <div className="flex items-center justify-between border-b border-border-light pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-primary" />
                  <span className="text-sm font-extrabold text-foreground uppercase tracking-wider">
                    Filters
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="rounded-lg p-1 text-text-muted hover:bg-background-alt"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ProductFilterSidebar
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={(slug) => {
                  setSelectedCategory(slug);
                  setMobileFilterOpen(false);
                }}
                selectedBrand={selectedBrand}
                onSelectBrand={(brand) => {
                  setSelectedBrand(brand);
                  setMobileFilterOpen(false);
                }}
                onResetFilters={handleResetFilters}
                activeFilterCount={activeFilterCount}
              />
            </div>
          </div>
        )}

        {/* Product Grid Area (3 Columns on Desktop, 2 on Tablet, 1-2 on Mobile) */}
        <main className="lg:col-span-3">
          {/* Result Counter & Active Header */}
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-border-light">
            <p className="text-xs sm:text-sm font-bold text-text-secondary">
              Showing{" "}
              <span className="text-foreground font-black">
                {filteredProducts.length}
              </span>{" "}
              {filteredProducts.length === 1 ? "Product" : "Products"}
            </p>

            <span className="text-xs text-text-muted hidden sm:inline">
              Industrial B2B Catalogue
            </span>
          </div>

          {/* Grid or Empty State */}
          {filteredProducts.length > 0 ? (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 items-stretch">
              {filteredProducts.map((product) => (
                <CatalogueProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState onReset={handleResetFilters} />
          )}
        </main>
      </div>
    </div>
  );
}
