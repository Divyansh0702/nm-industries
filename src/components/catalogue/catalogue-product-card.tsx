"use client";

import { useState } from "react";
import Link from "next/link";
import { Tag, Eye, PhoneCall } from "lucide-react";
import type { Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductDetailsModal } from "@/components/catalogue/product-details-modal";

interface CatalogueProductCardProps {
  product: Product;
}

export function CatalogueProductCard({ product }: CatalogueProductCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  const brandBadgeVariant =
    product.brand === "Dura-Kut"
      ? "accent"
      : product.brand === "Dura-Shine"
      ? "primary"
      : "default";

  return (
    <>
      <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/90 bg-white shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-lg)]">
        <div>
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

            {/* Brand Badge Top Left */}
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
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              <span className="truncate">
                {product.categories?.map((category) => category.name).join(", ") ||
                  product.category}
              </span>
              {product.productType && (
                <span className="shrink-0 rounded bg-surface-subtle px-2 py-0.5 text-[10px] font-semibold text-primary/80 border border-border-light">
                  {product.productType}
                </span>
              )}
            </div>

            <h3 className="mt-2 font-heading text-base font-bold tracking-tight text-foreground transition-colors group-hover:text-primary line-clamp-2">
              {product.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-text-secondary line-clamp-2">
              {product.shortDescription || product.description}
            </p>
          </div>
        </div>

        {/* Action Buttons: View Details & Enquire (Redirects to /contact) */}
        <div className="mt-auto border-t border-border-light bg-surface-subtle/40 p-4 sm:px-6">
          <div className="grid grid-cols-2 gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setDetailsOpen(true)}
              className="w-full justify-center text-xs font-bold"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Details</span>
            </Button>

            <Link
              href={`/contact?product=${encodeURIComponent(product.name)}`}
              className="w-full"
            >
              <Button
                type="button"
                variant="accent"
                size="sm"
                className="w-full justify-center text-xs font-bold"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Enquire</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Details Quick Modal */}
      {detailsOpen && (
        <ProductDetailsModal
          product={product}
          onClose={() => setDetailsOpen(false)}
        />
      )}
    </>
  );
}
