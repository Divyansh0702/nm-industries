"use client";

import Link from "next/link";
import { Filter, RotateCcw } from "lucide-react";
import type { ProductCategory } from "@/types";
import { Button } from "@/components/ui/button";

interface ProductFilterSidebarProps {
  categories: ProductCategory[];
  selectedCategory: string;
  onSelectCategory: (categorySlug: string) => void;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  onResetFilters: () => void;
  activeFilterCount: number;
}

const brands = ["All Brands", "Dura-Kut", "Dura-Shine", "PreAb"];

export function ProductFilterSidebar({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  onResetFilters,
  activeFilterCount,
}: ProductFilterSidebarProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-xs space-y-8">
      {/* Title & Clear Action */}
      <div className="flex items-center justify-between border-b border-border-light pb-4">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-foreground">
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </h3>
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Brand Filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
          Brand Family
        </h4>
        <div className="space-y-1.5">
          {brands.map((b) => {
            const isSelected =
              (b === "All Brands" && !selectedBrand) || selectedBrand === b;

            return (
              <button
                key={b}
                type="button"
                onClick={() => onSelectBrand(b === "All Brands" ? "" : b)}
                className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "bg-primary text-white font-bold"
                    : "text-foreground hover:bg-background-alt"
                }`}
              >
                <span>{b}</span>
                {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
          Product Categories
        </h4>
        <div className="space-y-1.5 max-h-[360px] overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => onSelectCategory("")}
            className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
              !selectedCategory
                ? "bg-primary text-white font-bold"
                : "text-foreground hover:bg-background-alt"
            }`}
          >
            <span>All Categories</span>
            {!selectedCategory && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-colors text-left ${
                  isSelected
                    ? "bg-primary text-white font-bold"
                    : "text-foreground hover:bg-background-alt"
                }`}
              >
                <span className="truncate">{cat.name}</span>
                {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0 ml-2" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Dedicated Pages Links */}
      <div className="border-t border-border-light pt-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
          Explore Category Pages
        </h4>
        <ul className="space-y-1.5 text-xs text-text-secondary">
          {categories.slice(0, 4).map((cat) => (
            <li key={cat.id}>
              <Link
                href={`/products/category/${cat.slug}`}
                className="hover:text-accent transition-colors flex items-center justify-between"
              >
                <span>{cat.name}</span>
                <span className="text-[11px] text-text-muted">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Consultation helper */}
      <div className="rounded-lg bg-background-alt border border-border-light p-4 text-xs text-text-secondary">
        <p className="font-bold text-foreground">Need Custom Specs?</p>
        <p className="mt-1">
          Contact our team directly for custom wheel dimensions, bulk quantities, or testing samples.
        </p>
        <Link href="/#contact" className="mt-3 block">
          <Button variant="outline" size="sm" className="w-full text-xs font-bold">
            Contact Specialist
          </Button>
        </Link>
      </div>
    </div>
  );
}
