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
        <Search className="pointer-events-none absolute left-4 h-4 w-4 text-text-muted" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by product name, brand, category, or application..."
          className="h-12 w-full rounded-xl border border-border bg-white pl-11 pr-10 text-sm text-foreground shadow-[var(--shadow-sm)] placeholder:text-text-muted transition-all focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-hidden"
        />
        {value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-3 rounded-full p-1.5 text-text-muted transition-colors hover:bg-background-alt hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {value && (
        <p className="mt-2 font-mono text-xs font-medium text-text-secondary">
          Showing results for &ldquo;{value}&rdquo; ({totalResults} products found)
        </p>
      )}
    </div>
  );
}
