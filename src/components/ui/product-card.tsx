import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import type { ProductItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const brandBadgeVariant =
    product.brand === "Dura-Kut"
      ? "accent"
      : product.brand === "Dura-Shine"
      ? "primary"
      : "default";

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
      {/* Product Image Container with Fixed Aspect Ratio */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Brand Tag Top Left */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <Badge
            variant={brandBadgeVariant}
            size="sm"
            className="font-bold shadow-xs bg-white/95"
          >
            <Tag className="mr-1 h-3 w-3 inline" />
            {product.brand}
          </Badge>
        </div>

        {/* Feature Badge Bottom Left */}
        {product.badge && (
          <div className="absolute bottom-3 left-3">
            <span className="rounded bg-black/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs shadow-xs">
              {product.badge}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
            {product.categories?.map((category) => category.name).join(", ") ||
              product.category}
          </span>
          <h3 className="mt-1 text-base font-bold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Action Button — Redirects to /contact */}
        <div className="mt-5 border-t border-border-light pt-4">
          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            className="block w-full"
          >
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-between group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-200 font-semibold"
            >
              <span>View Product / Enquire</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
