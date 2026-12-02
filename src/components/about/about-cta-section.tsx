import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function AboutCTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-20 lg:py-24 text-white">
      <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

      <Container size="wide" className="relative z-10 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block rounded-md bg-accent/20 border border-accent/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-light">
            Application Selection
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Find the Right Abrasive for Your Application
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto">
            Explore our product categories across Dura-Kut, Dura-Shine, and PreAb, or connect directly with our technical team for product matching.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/#categories">
              <Button variant="accent" size="lg" className="shadow-lg shadow-accent/25 font-bold">
                <span>Explore Products</span>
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
                <span>Request an Enquiry</span>
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
