import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductCategory } from "@/types";
import { Badge } from "@/components/ui/badge";

interface CategoryCardProps {
  category: ProductCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
      {/* Category Image Container with Fixed Aspect Ratio */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        
        {category.itemCount && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="primary" size="sm" className="bg-white/95 text-primary font-bold shadow-xs">
              {category.itemCount}
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-primary">
            {category.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary line-clamp-3">
            {category.description}
          </p>
        </div>

        {/* Action Link */}
        <div className="mt-5 border-t border-border-light pt-3">
          <Link
            href={`/products/category/${category.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-accent-dark group-hover:translate-x-1 duration-200"
          >
            <span>Explore Category</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
