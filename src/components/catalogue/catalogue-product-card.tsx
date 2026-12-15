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
      <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
        <div>
          {/* Product Image with Fixed Aspect Ratio */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Brand Badge Top Left */}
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
          <div className="p-5">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-text-muted">
              <span>
                {product.categories?.map((category) => category.name).join(", ") ||
                  product.category}
              </span>
              {product.productType && (
                <span className="text-[11px] font-semibold text-primary/80 lowercase first-letter:uppercase">
                  {product.productType}
                </span>
              )}
            </div>

            <h3 className="mt-2 text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-text-secondary line-clamp-2">
              {product.shortDescription || product.description}
            </p>
          </div>
        </div>

        {/* Action Buttons: View Details & Enquire (Redirects to /contact) */}
        <div className="p-5 pt-0 border-t border-border-light mt-4">
          <div className="grid grid-cols-2 gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setDetailsOpen(true)}
              className="w-full justify-center text-xs font-bold"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>View Details</span>
            </Button>

            <Link
              href={`/contact?product=${encodeURIComponent(product.name)}`}
              className="w-full"
            >
              <Button
                type="button"
                variant="accent"
                size="sm"
                className="w-full justify-center text-xs font-bold shadow-xs"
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
