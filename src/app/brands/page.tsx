import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { BrandCard } from "@/components/ui/brand-card";
import { SectionHeading } from "@/components/ui/section-heading";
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
        <div className="pointer-events-none absolute inset-0 industrial-grid-bg" />
        <div className="pointer-events-none absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-36 -left-36 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />

        <Container size="wide" className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-100 backdrop-blur-md shadow-xs">
              <span className="h-2 w-2 rounded-full bg-accent-light animate-pulse" />
              <span>Brand Portfolio</span>
            </div>

            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Our Brands. Different Applications. Industrial Performance.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Explore our abrasive product families designed for cutting, grinding,
              surface conditioning, and finishing applications.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="#brands-grid">
                <Button variant="accent" size="lg" className="font-bold">
                  <span>Explore Brand Families</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/25 bg-white/[0.08] text-white hover:border-white hover:bg-white hover:text-primary font-bold backdrop-blur-md"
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
      <section id="brands-grid" className="py-16 sm:py-22 lg:py-26 bg-background-alt scroll-mt-18">
        <Container size="wide">
          <SectionHeading
            badge="Distinct Mechanical Disciplines"
            title="Purpose-Engineered Brand Ranges"
            subtitle="Each brand is formulated with specific abrasive grains, reinforcing structures, and bond matrices to excel in its designated material-removal role."
            align="center"
          />

          <div className="grid gap-8 md:grid-cols-3 items-stretch">
            {brandFamilies.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Bottom Consultation CTA */}
      <section className="relative overflow-hidden bg-primary py-16 sm:py-20 text-white">
        <div className="pointer-events-none absolute inset-0 industrial-dots-bg opacity-60" />
        <Container size="wide" className="relative z-10 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
              Not sure which brand fits your metalworking application?
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              Our technical product team can evaluate your workpiece materials, tools, and cycle time goals to recommend the ideal wheel specifications.
            </p>
            <div className="mt-7 flex justify-center gap-4">
              <Link href="/contact">
                <Button variant="accent" size="lg" className="font-bold">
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
