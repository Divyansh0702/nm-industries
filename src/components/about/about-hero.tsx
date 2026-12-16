import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldCheck, Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-24 lg:py-28 text-white">
      <div className="pointer-events-none absolute inset-0 industrial-grid-bg" />
      <div className="pointer-events-none absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-36 -left-36 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />

      <Container size="wide" className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading & Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-100 backdrop-blur-md shadow-xs">
              <span className="h-2 w-2 rounded-full bg-accent-light animate-pulse" />
              <span>About NM Industries</span>
            </div>

            <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] leading-[1.1]">
              Industrial Abrasive Solutions Built for Performance
            </h1>

            <p className="mt-6 max-w-2xl text-base text-slate-300 sm:text-lg leading-relaxed font-normal">
              NM Industries provides abrasive solutions for cutting, grinding,
              polishing, and surface finishing applications across industrial
              environments.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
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

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/12 pt-8">
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                <ShieldCheck className="h-5 w-5 text-accent-light shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-sm font-bold text-white">Application Focused</h4>
                  <p className="text-xs text-slate-300 mt-1">Engineered for workpiece compatibility</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                <Layers className="h-5 w-5 text-white shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-sm font-bold text-white">Multi-Brand Range</h4>
                  <p className="text-xs text-slate-300 mt-1">Dura-Kut, Dura-Shine &amp; PreAb</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                <Sparkles className="h-5 w-5 text-accent-light shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-sm font-bold text-white">B2B Product Support</h4>
                  <p className="text-xs text-slate-300 mt-1">Guidance on grain &amp; wheel specs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-3 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-primary-dark">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/Hero%20Section/industrial_metal_cutting.jpg"
                    alt="NM Industries industrial abrasives and precision grinding tools"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/25 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/15 bg-primary-dark/85 p-4 backdrop-blur-md shadow-lg">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light">
                      Industrial Product Portfolio
                    </span>
                    <p className="mt-1 font-heading text-sm font-bold text-white">
                      Cutting &bull; Grinding &bull; Finishing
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
