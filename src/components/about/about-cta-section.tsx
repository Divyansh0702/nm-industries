import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function AboutCTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-22 lg:py-24 text-white">
      <div className="pointer-events-none absolute inset-0 industrial-grid-bg" />
      <div className="pointer-events-none absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

      <Container size="wide" className="relative z-10 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/40 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-light">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
            Application Selection
          </span>

          <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Find the Right Abrasive for Your Application
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Explore our product categories across Dura-Kut, Dura-Shine, and PreAb, or connect directly with our technical team for product matching.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/products">
              <Button variant="accent" size="lg" className="font-bold">
                <span>Explore Products</span>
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
                <span>Request an Enquiry</span>
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
