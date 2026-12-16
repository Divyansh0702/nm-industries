import { SearchX, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset: () => void;
}

export function EmptyState({
  title = "No Products Found",
  description = "No abrasive products match your current search and filter selections. Try adjusting your keywords or clearing the active filters.",
  onReset,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white p-12 text-center shadow-[var(--shadow-sm)]">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-subtle border border-border-light text-text-muted">
        <SearchX className="h-8 w-8" />
      </div>

      <h3 className="font-heading text-xl font-extrabold text-foreground">
        {title}
      </h3>

      <p className="mt-2 max-w-md text-sm text-text-secondary leading-relaxed">
        {description}
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button
          type="button"
          variant="accent"
          size="md"
          onClick={onReset}
          className="font-bold"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset All Filters</span>
        </Button>
      </div>
    </div>
  );
}
