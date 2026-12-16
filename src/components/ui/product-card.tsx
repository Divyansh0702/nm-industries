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
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/90 bg-white shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-lg)]">
      {/* Studio Product Showcase Stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden studio-stage border-b border-border-light p-5">
        <div className="pointer-events-none absolute inset-0 studio-grid-light opacity-70" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain object-center mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
        />

        {/* Brand Tag Top Left */}
        <div className="absolute top-3.5 left-3.5 z-20">
          <Badge
            variant={brandBadgeVariant}
            size="sm"
            className="bg-white/95 font-bold shadow-2xs backdrop-blur-xs"
          >
            <Tag className="mr-1 h-3 w-3 inline" />
            {product.brand}
          </Badge>
        </div>

        {/* Feature Badge Top Right */}
        {product.badge && (
          <div className="absolute top-3.5 right-3.5 z-20">
            <span className="inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-white shadow-2xs">
              {product.badge}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            {product.categories?.map((category) => category.name).join(", ") ||
              product.category}
          </span>
          <h3 className="mt-1.5 font-heading text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary line-clamp-2">
            {product.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Action Button — Redirects to /contact */}
        <div className="mt-6 border-t border-border-light pt-4">
          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            className="block w-full"
          >
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-between font-semibold group-hover:bg-primary group-hover:text-white group-hover:border-primary"
            >
              <span>View Product / Enquire</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
