import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { BrandInfo } from "@/types";
import { Button } from "@/components/ui/button";

interface BrandCardProps {
  brand: BrandInfo;
}

export function BrandCard({ brand }: BrandCardProps) {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/90 bg-white shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-xl)]">
      {/* Crisp Brand Accent Top Bar */}
      <div
        className="h-1.5 w-full"
        style={{ backgroundColor: brand.accentColor || "#0b172a" }}
      />

      {/* Brand Studio Preview Stage */}
      <div className="relative aspect-[16/9] w-full overflow-hidden studio-stage border-b border-border-light p-6">
        <div className="pointer-events-none absolute inset-0 studio-grid-light opacity-70" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={brand.heroImage}
          alt={`${brand.name} product family`}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain object-center mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute top-3.5 left-4 z-20">
          <span className="inline-flex items-center rounded-full border border-border bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary shadow-2xs backdrop-blur-xs">
            {brand.tagline}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          {/* Brand Header */}
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-heading text-2xl font-extrabold tracking-tight text-primary">
              {brand.name}
            </h3>
            <span className="rounded-full bg-background-alt border border-border-light px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-muted">
              Brand Family
            </span>
          </div>

          {/* Positioning */}
          <p className="mt-2 text-sm font-bold text-accent">
            {brand.positioning}
          </p>

          {/* Description */}
          <p className="mt-3.5 text-sm leading-relaxed text-text-secondary">
            {brand.description}
          </p>

          {/* Product Range Highlights */}
          <div className="mt-6 border-t border-border-light pt-5">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
              Specialized Range
            </h4>
            <ul className="mt-3.5 space-y-2.5">
              {brand.specialty.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-foreground"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/8 text-primary ring-1 ring-primary/15">
                    <Check className="h-3 w-3" />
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
              className="w-full justify-between font-bold group-hover:bg-accent group-hover:shadow-md group-hover:shadow-accent/25"
            >
              <span>Explore {brand.name}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
