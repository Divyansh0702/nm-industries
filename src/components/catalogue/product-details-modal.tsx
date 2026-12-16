"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, CheckCircle2, Tag, Layers, PhoneCall, ArrowRight } from "lucide-react";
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-primary-dark/65 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative flex w-full max-w-2xl max-h-[90vh] flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-2xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-border-light bg-surface-subtle px-6 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant={brandBadgeVariant} size="sm" className="font-bold">
              <Tag className="mr-1 h-3 w-3 inline" />
              {product.brand}
            </Badge>
            <span className="font-mono text-[11px] font-semibold text-text-muted uppercase tracking-wider">
              {product.categories?.map((category) => category.name).join(", ") ||
                product.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-text-muted transition-colors hover:bg-border-light hover:text-foreground cursor-pointer"
            aria-label="Close details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Studio Image & Title */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <div className="relative aspect-[16/10] w-full sm:w-52 shrink-0 overflow-hidden rounded-2xl studio-stage border border-border p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain object-center mix-blend-multiply"
              />
            </div>
            <div>
              <h2
                id="product-modal-title"
                className="font-heading text-xl sm:text-2xl font-extrabold text-foreground leading-tight"
              >
                {product.name}
              </h2>
              {product.productType && (
                <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Classification: {product.productType}
                </p>
              )}
              {product.badge && (
                <span className="mt-3 inline-flex items-center rounded-full bg-primary px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-white">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted mb-2.5">
              Product Overview
            </h3>
            <p className="rounded-2xl border border-border-light bg-surface-subtle p-4 sm:p-5 text-sm sm:text-base leading-relaxed text-text-secondary">
              {product.description}
            </p>
          </div>

          {/* Key Applications */}
          {product.applications && product.applications.length > 0 && (
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted mb-3">
                Industrial Applications
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {product.applications.map((app, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 rounded-xl bg-white border border-border-light p-3 text-xs font-semibold text-foreground shadow-2xs"
                  >
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                    <span>{app}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Brand Info */}
          <div className="rounded-2xl border border-border-light bg-surface-subtle p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-text-secondary">
              <Layers className="h-4 w-4 text-primary" />
              <span>
                Brand Family: <strong className="text-foreground">{product.brand}</strong>
              </span>
            </div>
            <Link
              href={`/brands/${product.brand.toLowerCase().replace(/\s+/g, "-")}`}
              className="inline-flex items-center gap-1 font-bold text-accent hover:underline"
            >
              <span>Explore {product.brand} range</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Footer Actions — Redirects directly to /contact with product param */}
        <div className="border-t border-border-light bg-surface-subtle px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-bold text-text-secondary hover:text-foreground cursor-pointer"
          >
            Back to catalogue
          </button>

          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            <Button variant="accent" size="md" className="w-full sm:w-auto font-bold">
              <PhoneCall className="h-4 w-4" />
              <span>Enquire About This Product</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
