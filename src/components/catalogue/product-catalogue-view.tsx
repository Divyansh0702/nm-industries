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
}: ProductCatalogueViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory) count++;
    if (selectedBrand) count++;
    if (searchQuery.trim()) count++;
    return count;
  }, [selectedCategory, selectedBrand, searchQuery]);

  const filteredProducts = useMemo(() => {
    return initialProducts
      .filter((product) => {
        if (
          selectedCategory &&
          product.categorySlug !== selectedCategory &&
          !product.categories?.some(
            (category) => category.slug === selectedCategory
          )
        ) {
          return false;
        }

        if (
          selectedBrand &&
          product.brand.toLowerCase() !== selectedBrand.toLowerCase()
        ) {
          return false;
        }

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

          if (
            !matchName &&
            !matchBrand &&
            !matchCategory &&
            !matchDesc &&
            !matchType &&
            !matchApps
          ) {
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
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.name.localeCompare(b.name);
      });
  }, [initialProducts, selectedCategory, selectedBrand, searchQuery, sortBy]);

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
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1">
            <ProductSearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onClear={() => setSearchQuery("")}
              totalResults={filteredProducts.length}
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="h-12 lg:hidden font-bold flex items-center gap-1.5 rounded-xl"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </Button>

            <div className="relative flex items-center">
              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <div className="relative">
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-12 rounded-xl border border-border bg-white px-4 pr-10 text-xs sm:text-sm font-semibold text-foreground shadow-[var(--shadow-sm)] appearance-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden cursor-pointer"
                >
                  <option value="featured">Sort: Featured First</option>
                  <option value="name-asc">Sort: Name (A–Z)</option>
                  <option value="name-desc">Sort: Name (Z–A)</option>
                </select>
                <ArrowUpDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-text-muted" />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-1">
          <CatalogueCategoryBar
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold">
            <span className="font-mono uppercase tracking-wider text-text-muted">
              Active Filters:
            </span>

            {selectedCategory && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/8 px-3 py-1 text-primary font-semibold">
                Category:{" "}
                {categories.find((c) => c.slug === selectedCategory)?.name ||
                  selectedCategory}
                <button
                  type="button"
                  onClick={() => setSelectedCategory("")}
                  className="hover:text-accent cursor-pointer"
                  aria-label="Remove category filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {selectedBrand && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/8 px-3 py-1 text-primary font-semibold">
                Brand: {selectedBrand}
                <button
                  type="button"
                  onClick={() => setSelectedBrand("")}
                  className="hover:text-accent cursor-pointer"
                  aria-label="Remove brand filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/8 px-3 py-1 text-accent font-semibold">
                &ldquo;{searchQuery}&rdquo;
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="hover:text-accent-dark cursor-pointer"
                  aria-label="Clear search query"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}

            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-bold text-accent hover:underline ml-1 cursor-pointer"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Main Layout: Sidebar Filters + Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-1 sticky top-28">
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

        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex bg-primary-dark/60 backdrop-blur-xs lg:hidden animate-fade-in">
            <div className="relative ml-auto h-full w-full max-w-xs bg-white p-6 shadow-2xl overflow-y-auto animate-slide-down">
              <div className="flex items-center justify-between border-b border-border-light pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-primary" />
                  <span className="font-mono text-xs font-bold text-foreground uppercase tracking-wider">
                    Filters
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="rounded-xl p-1.5 text-text-muted hover:bg-background-alt cursor-pointer"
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

        <main className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6 pb-3.5 border-b border-border-light">
            <p className="text-xs sm:text-sm font-semibold text-text-secondary">
              Showing{" "}
              <span className="font-mono text-foreground font-bold">
                {filteredProducts.length}
              </span>{" "}
              {filteredProducts.length === 1 ? "Product" : "Products"}
            </p>

            <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted hidden sm:inline">
              Industrial B2B Catalogue
            </span>
          </div>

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
