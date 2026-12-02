import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import type { BrandInfo } from "@/types";

interface BrandHeroProps {
  brand: BrandInfo;
}

export function BrandHero({ brand }: BrandHeroProps) {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-20 lg:py-28 text-white">
      {/* Industrial grid & ambient glow */}
      <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div
        className="absolute -top-36 -right-36 h-96 w-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ backgroundColor: brand.accentColor }}
      />

      <Container size="wide" className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading & Positioning */}
          <div className="lg:col-span-7">
            {/* Breadcrumb / Brand Tag */}
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Link href="/brands" className="hover:text-white transition-colors">
                Brands
              </Link>
              <span>/</span>
              <span className="text-accent-light font-bold">{brand.name}</span>
            </div>

            {/* Brand Title */}
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {brand.name}
            </h1>

            {/* Positioning Statement */}
            <p className="mt-4 text-xl sm:text-2xl font-bold text-accent-light">
              {brand.positioning}
            </p>

            {/* Description */}
            <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg leading-relaxed">
              {brand.description}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="#product-range">
                <Button variant="accent" size="lg" className="shadow-lg shadow-accent/25 font-bold">
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              <Link href="#enquiry">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-primary font-bold backdrop-blur-xs transition-all duration-200"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Request Enquiry</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Image Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/5 p-2.5 shadow-2xl backdrop-blur-xs">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={brand.heroImage}
                    alt={`${brand.name} industrial abrasive tools`}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-transparent to-transparent" />

                  {/* High contrast overlay badge */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/20 bg-primary/95 p-4 backdrop-blur-md shadow-lg">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-accent-light">
                      Brand Family
                    </span>
                    <p className="text-base font-bold text-white mt-0.5">
                      {brand.tagline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative industrial corner accents */}
              <div className="absolute -top-3 -left-3 h-6 w-6 border-t-2 border-l-2 border-accent" />
              <div className="absolute -bottom-3 -right-3 h-6 w-6 border-b-2 border-r-2 border-accent" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
