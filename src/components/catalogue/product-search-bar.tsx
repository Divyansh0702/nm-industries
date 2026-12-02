"use client";

import { Search, X } from "lucide-react";

interface ProductSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  totalResults: number;
}

export function ProductSearchBar({
  value,
  onChange,
  onClear,
  totalResults,
}: ProductSearchBarProps) {
  return (
    <div className="relative w-full">
      <div className="relative flex items-center">
        <Search className="absolute left-3.5 h-5 w-5 text-text-muted pointer-events-none" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by product name, brand, category, or application..."
          className="w-full rounded-xl border border-border bg-white pl-11 pr-10 py-3 text-sm text-foreground shadow-xs placeholder:text-text-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-hidden"
        />
        {value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-3.5 rounded-full p-1 text-text-muted hover:bg-background-alt hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {value && (
        <p className="mt-2 text-xs font-semibold text-text-secondary">
          Showing results for &ldquo;{value}&rdquo; ({totalResults} products found)
        </p>
      )}
    </div>
  );
}
