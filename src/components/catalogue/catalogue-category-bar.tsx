"use client";

import Link from "next/link";
import type { ProductCategory } from "@/types";
import { cn } from "@/lib/utils";

interface CatalogueCategoryBarProps {
  categories: ProductCategory[];
  selectedCategory: string;
  onSelectCategory?: (categorySlug: string) => void;
}

export function CatalogueCategoryBar({
  categories,
  selectedCategory,
  onSelectCategory,
}: CatalogueCategoryBarProps) {
  const pillBase =
    "rounded-full px-4 py-2 text-xs font-semibold tracking-tight transition-all duration-150 cursor-pointer whitespace-nowrap";

  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-none">
      <div className="flex items-center gap-2 min-w-max">
        {onSelectCategory ? (
          <button
            type="button"
            onClick={() => onSelectCategory("")}
            className={cn(
              pillBase,
              !selectedCategory
                ? "bg-primary text-white shadow-sm"
                : "border border-border bg-white text-text-secondary hover:border-primary/40 hover:bg-surface-subtle hover:text-primary"
            )}
          >
            All Products
          </button>
        ) : (
          <Link
            href="/products"
            className={cn(
              pillBase,
              "border border-border bg-white text-text-secondary hover:border-primary/40 hover:bg-surface-subtle hover:text-primary"
            )}
          >
            All Products
          </Link>
        )}

        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.slug;

          if (onSelectCategory) {
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className={cn(
                  pillBase,
                  isSelected
                    ? "bg-primary text-white shadow-sm"
                    : "border border-border bg-white text-text-secondary hover:border-primary/40 hover:bg-surface-subtle hover:text-primary"
                )}
              >
                {cat.name}
              </button>
            );
          }

          return (
            <Link
              key={cat.id}
              href={`/products/category/${cat.slug}`}
              className={cn(
                pillBase,
                isSelected
                  ? "bg-primary text-white shadow-sm"
                  : "border border-border bg-white text-text-secondary hover:border-primary/40 hover:bg-surface-subtle hover:text-primary"
              )}
            >
              {cat.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
