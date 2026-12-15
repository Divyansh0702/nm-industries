"use client";

import Link from "next/link";
import { X, CheckCircle2, Tag, Layers, PhoneCall } from "lucide-react";
import type { Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProductDetailsModalProps {
  product: Product;
  onClose: () => void;
}

export function ProductDetailsModal({
  product,
  onClose,
}: ProductDetailsModalProps) {
  const brandBadgeVariant =
    product.brand === "Dura-Kut"
      ? "accent"
      : product.brand === "Dura-Shine"
      ? "primary"
      : "default";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-border animate-slide-up max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-border-light px-6 py-4 bg-background-alt">
          <div className="flex items-center gap-2">
            <Badge variant={brandBadgeVariant} size="sm" className="font-bold">
              <Tag className="mr-1 h-3 w-3 inline" />
              {product.brand}
            </Badge>
            <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">
              {product.categories?.map((category) => category.name).join(", ") ||
                product.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-text-muted hover:bg-border-light hover:text-foreground transition-colors"
            aria-label="Close details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Image & Title */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="relative aspect-[16/10] w-full sm:w-48 shrink-0 overflow-hidden rounded-lg bg-slate-900 border border-border-light">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground leading-tight">
                {product.name}
              </h2>
              {product.productType && (
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-accent">
                  Classification: {product.productType}
                </p>
              )}
              {product.badge && (
                <span className="mt-3 inline-block rounded bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
              Product Overview
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-text-secondary bg-background-alt p-4 rounded-lg border border-border-light">
              {product.description}
            </p>
          </div>

          {/* Key Applications */}
          {product.applications && product.applications.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3">
                Industrial Applications
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {product.applications.map((app, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-md bg-white border border-border-light p-2.5 text-xs font-semibold text-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                    <span>{app}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Brand Info */}
          <div className="rounded-lg border border-border-light bg-slate-50 p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-text-secondary">
              <Layers className="h-4 w-4 text-primary" />
              <span>Brand Family: <strong>{product.brand}</strong></span>
            </div>
            <Link
              href={`/brands/${product.brand.toLowerCase().replace(/\s+/g, '-')}`}
              className="font-bold text-accent hover:underline"
            >
              Explore {product.brand} range &rarr;
            </Link>
          </div>
        </div>

        {/* Footer Actions — Redirects directly to /contact with product param */}
        <div className="border-t border-border-light p-4 px-6 bg-background-alt flex flex-col sm:flex-row justify-between items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-bold text-text-secondary hover:text-foreground"
          >
            Back to catalogue
          </button>

          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            onClick={onClose}
          >
            <Button variant="accent" size="md" className="font-bold shadow-sm">
              <PhoneCall className="h-4 w-4" />
              <span>Enquire About This Product</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
