import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { BrandCard } from "@/components/ui/brand-card";
import { brandFamilies } from "@/data/brands";

export const metadata: Metadata = {
  title: "Our Brands — Dura-Kut, Dura-Shine, PreAb",
  description:
    "Explore NM Industries' purpose-built abrasive brand families: Dura-Kut for precision cutting, Dura-Shine for surface conditioning & finishing, and PreAb for heavy-duty grinding.",
};

export default function BrandsPage() {
  return (
    <div className="flex flex-col">
      {/* 1. Page Hero */}
      <section className="relative overflow-hidden bg-primary py-16 sm:py-24 lg:py-28 text-white">
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-36 -left-36 h-96 w-96 rounded-full bg-primary-light/50 blur-3xl pointer-events-none" />

        <Container size="wide" className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm shadow-xs mb-6">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>Brand Portfolio</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.12]">
              Our Brands. Different Applications. Industrial Performance.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Explore our abrasive product families designed for cutting, grinding,
              surface conditioning, and finishing applications.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="#brands-grid">
                <Button variant="accent" size="lg" className="shadow-lg shadow-accent/25 font-bold">
                  <span>Explore Brand Families</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/#contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-primary font-bold backdrop-blur-xs transition-all duration-200"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Request a Quote</span>
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Brand Cards Grid */}
      <section id="brands-grid" className="py-16 sm:py-20 lg:py-24 bg-background-alt scroll-mt-18">
        <Container size="wide">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="mb-3 inline-block rounded-md bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
              Distinct Mechanical Disciplines
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Purpose-Engineered Brand Ranges
            </h2>
            <p className="mt-3 text-base text-text-secondary leading-relaxed">
              Each brand is formulated with specific abrasive grains, reinforcing structures, and bond matrices to excel in its designated material-removal role.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 items-stretch">
            {brandFamilies.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Bottom Consultation CTA */}
      <section className="relative overflow-hidden bg-primary py-16 sm:py-20 text-white">
        <Container size="wide" className="text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Not sure which brand fits your metalworking application?
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-200">
              Our technical product team can evaluate your workpiece materials, tools, and cycle time goals to recommend the ideal wheel specifications.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <Link href="/#contact">
                <Button variant="accent" size="md" className="font-bold">
                  <span>Speak With a Specialist</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
