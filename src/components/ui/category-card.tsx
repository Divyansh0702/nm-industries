import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductCategory } from "@/types";

interface CategoryCardProps {
  category: ProductCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/products/category/${category.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/90 bg-white shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-lg)]"
    >
      {/* Studio Product Showcase Stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden studio-stage border-b border-border-light p-5">
        <div className="pointer-events-none absolute inset-0 studio-grid-light opacity-70" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain object-center mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
        />

        {category.itemCount && (
          <div className="absolute top-3.5 right-3.5 z-20">
            <span className="inline-flex items-center rounded-full border border-border bg-white/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-primary shadow-2xs backdrop-blur-xs">
              {category.itemCount}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-heading text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
            {category.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary line-clamp-3">
            {category.description}
          </p>
        </div>

        {/* Action Strip */}
        <div className="mt-6 flex items-center justify-between border-t border-border-light pt-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent transition-colors group-hover:text-accent-dark">
            Explore Category
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background-alt text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:translate-x-0.5">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
