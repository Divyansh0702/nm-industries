import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/catalogue/breadcrumb";
import type { BrandInfo } from "@/types";

interface BrandHeroProps {
  brand: BrandInfo;
}

export function BrandHero({ brand }: BrandHeroProps) {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-20 lg:py-26 text-white">
      <div className="pointer-events-none absolute inset-0 industrial-grid-bg" />
      <div
        className="pointer-events-none absolute -top-36 -right-36 h-96 w-96 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: brand.accentColor }}
      />

      <Container size="wide" className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading & Positioning */}
          <div className="lg:col-span-7">
            <Breadcrumb
              variant="dark"
              items={[
                { label: "Brands", href: "/brands" },
                { label: brand.name },
              ]}
            />

            <h1 className="mt-2 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {brand.name}
            </h1>

            <p className="mt-4 font-heading text-xl sm:text-2xl font-bold text-accent-light">
              {brand.positioning}
            </p>

            <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg leading-relaxed">
              {brand.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="#product-range">
                <Button variant="accent" size="lg" className="font-bold">
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              <Link href="#enquiry">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/25 bg-white/[0.08] text-white hover:border-white hover:bg-white hover:text-primary font-bold backdrop-blur-md"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Request Enquiry</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Studio Product Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/[0.08] p-3 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl studio-stage p-6">
                  <div className="pointer-events-none absolute inset-0 studio-grid-light opacity-70" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={brand.heroImage}
                    alt={`${brand.name} industrial abrasive tools`}
                    className="relative z-10 h-full w-full object-contain object-center mix-blend-multiply"
                  />

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 z-20 rounded-xl border border-border bg-white/95 p-3.5 backdrop-blur-md shadow-md">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                      Brand Family
                    </span>
                    <p className="mt-0.5 font-heading text-sm font-bold text-primary">
                      {brand.tagline}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute -top-2.5 -left-2.5 h-7 w-7 rounded-tl-lg border-t-2 border-l-2 border-accent" />
              <div className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-7 w-7 rounded-br-lg border-b-2 border-r-2 border-accent" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
