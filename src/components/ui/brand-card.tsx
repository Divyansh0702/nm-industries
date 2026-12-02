import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { BrandInfo } from "@/types";
import { Button } from "@/components/ui/button";

interface BrandCardProps {
  brand: BrandInfo;
}

export function BrandCard({ brand }: BrandCardProps) {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl">
      {/* Decorative accent top bar */}
      <div
        className="h-1.5 w-full"
        style={{ backgroundColor: brand.accentColor || "#0f1f3d" }}
      />

      {/* Brand Image Preview */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={brand.heroImage}
          alt={`${brand.name} product family`}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
          <span className="rounded bg-white/95 px-2.5 py-1 text-xs font-bold text-primary shadow-xs">
            {brand.tagline}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          {/* Brand Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-extrabold tracking-tight text-primary">
              {brand.name}
            </h3>
            <span className="rounded-md bg-background-alt px-2.5 py-1 text-xs font-bold text-text-secondary">
              Product Family
            </span>
          </div>

          {/* Positioning */}
          <p className="mt-2 text-sm font-bold text-accent">
            {brand.positioning}
          </p>

          {/* Description */}
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">
            {brand.description}
          </p>

          {/* Product Range Highlights */}
          <div className="mt-6 border-t border-border-light pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">
              Specialized Range Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {brand.specialty.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-foreground">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Explore Brand CTA */}
        <div className="mt-8 border-t border-border-light pt-5">
          <Link href={`/brands/${brand.slug}`} className="block w-full">
            <Button
              variant="primary"
              size="md"
              className="w-full justify-between font-bold group-hover:bg-accent group-hover:border-accent transition-colors"
            >
              <span>Explore {brand.name}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
