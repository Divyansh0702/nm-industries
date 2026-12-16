import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BrandCategoryItem } from "@/types";
import { Button } from "@/components/ui/button";

interface BrandProductCategoryCardProps {
  category: BrandCategoryItem;
  brandName: string;
}

export function BrandProductCategoryCard({
  category,
  brandName,
}: BrandProductCategoryCardProps) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/90 bg-white shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-lg)]">
      {/* Studio Category Stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden studio-stage border-b border-border-light p-5">
        <div className="pointer-events-none absolute inset-0 studio-grid-light opacity-70" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={category.image}
          alt={category.title}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain object-center mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
        />

        {category.badge && (
          <div className="absolute top-3.5 right-3.5 z-20">
            <span className="inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-white shadow-2xs">
              {category.badge}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            {brandName} Range
          </span>
          <h3 className="mt-1.5 font-heading text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
            {category.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
            {category.description}
          </p>
        </div>

        {/* View Products CTA */}
        <div className="mt-6 border-t border-border-light pt-4">
          <Link
            href={`/contact?brand=${encodeURIComponent(brandName)}&category=${encodeURIComponent(category.title)}`}
            className="block w-full"
          >
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-between font-semibold group-hover:bg-primary group-hover:text-white group-hover:border-primary"
            >
              <span>View Products / Enquire</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
