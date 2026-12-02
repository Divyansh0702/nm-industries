"use client";

import Link from "next/link";
import type { ProductCategory } from "@/types";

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
  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-none">
      <div className="flex items-center gap-2 min-w-max">
        {onSelectCategory ? (
          <button
            type="button"
            onClick={() => onSelectCategory("")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
              !selectedCategory
                ? "bg-primary text-white shadow-xs"
                : "bg-white border border-border text-foreground hover:bg-background-alt"
            }`}
          >
            All Products
          </button>
        ) : (
          <Link
            href="/products"
            className="rounded-full px-4 py-2 text-xs font-bold bg-white border border-border text-foreground hover:bg-background-alt"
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
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  isSelected
                    ? "bg-primary text-white shadow-xs"
                    : "bg-white border border-border text-foreground hover:bg-background-alt"
                }`}
              >
                {cat.name}
              </button>
            );
          }

          return (
            <Link
              key={cat.id}
              href={`/products/category/${cat.slug}`}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                isSelected
                  ? "bg-primary text-white shadow-xs"
                  : "bg-white border border-border text-foreground hover:bg-background-alt"
              }`}
            >
              {cat.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
