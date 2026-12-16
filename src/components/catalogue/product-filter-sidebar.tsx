"use client";

import Link from "next/link";
import { Filter, RotateCcw, ArrowRight } from "lucide-react";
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
    <div className="rounded-2xl border border-border/90 bg-white p-6 shadow-[var(--shadow-sm)] space-y-7">
      {/* Title & Clear Action */}
      <div className="flex items-center justify-between border-b border-border-light pb-4">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <h3 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-foreground">
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </h3>
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Brand Filter */}
      <div>
        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted mb-3">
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
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-primary text-white shadow-xs"
                    : "text-foreground hover:bg-surface-subtle"
                }`}
              >
                <span>{b}</span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-accent-light" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted mb-3">
          Product Categories
        </h4>
        <div className="space-y-1.5 max-h-[360px] overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => onSelectCategory("")}
            className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
              !selectedCategory
                ? "bg-primary text-white shadow-xs"
                : "text-foreground hover:bg-surface-subtle"
            }`}
          >
            <span>All Categories</span>
            {!selectedCategory && (
              <span className="h-2 w-2 rounded-full bg-accent-light" />
            )}
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all text-left cursor-pointer ${
                  isSelected
                    ? "bg-primary text-white shadow-xs"
                    : "text-foreground hover:bg-surface-subtle"
                }`}
              >
                <span className="truncate">{cat.name}</span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-accent-light shrink-0 ml-2" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Dedicated Pages Links */}
      <div className="border-t border-border-light pt-5">
        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted mb-3">
          Category Pages
        </h4>
        <ul className="space-y-2 text-xs text-text-secondary">
          {categories.slice(0, 4).map((cat) => (
            <li key={cat.id}>
              <Link
                href={`/products/category/${cat.slug}`}
                className="group flex items-center justify-between font-medium hover:text-accent transition-colors"
              >
                <span>{cat.name}</span>
                <ArrowRight className="h-3 w-3 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Consultation Helper */}
      <div className="rounded-xl bg-primary p-4.5 text-xs text-white shadow-sm">
        <p className="font-heading text-sm font-bold text-white">
          Need Custom Specs?
        </p>
        <p className="mt-1.5 text-slate-300 leading-relaxed">
          Contact our team directly for custom wheel dimensions, bulk quantities, or testing samples.
        </p>
        <Link href="/contact" className="mt-4 block">
          <Button variant="accent" size="sm" className="w-full text-xs font-bold">
            Contact Specialist
          </Button>
        </Link>
      </div>
    </div>
  );
}
