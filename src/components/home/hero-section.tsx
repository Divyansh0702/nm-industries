import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Layers, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-24 lg:py-28 text-white">
      {/* Architectural Grid & Ambient Industrial Lighting */}
      <div className="pointer-events-none absolute inset-0 industrial-grid-bg" />
      <div className="pointer-events-none absolute -top-40 right-0 h-[34rem] w-[34rem] rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-[30rem] w-[30rem] rounded-full bg-blue-500/15 blur-3xl" />

      <Container size="wide" className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-100 backdrop-blur-md shadow-xs">
              <span className="h-2 w-2 rounded-full bg-accent-light animate-pulse" />
              <span>Industrial Abrasives &amp; Power Tool Accessories</span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] leading-[1.09]">
              Driven by Experience.
              <span className="block mt-1.5 text-slate-200">
                Powered by Innovation.
              </span>
              <span className="block mt-1.5 bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                Committed to Excellence in Abrasives.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="mt-6 max-w-xl text-base text-slate-300 sm:text-lg leading-relaxed">
              Building trust. Delivering performance. Shaping the future of industrial
              cutting, grinding, polishing, and surface conditioning.
            </p>

            {/* Action CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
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
                  <span>Request a Quote</span>
                </Button>
              </Link>
            </div>

            {/* Capability Strip */}
            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/12 pt-8 sm:grid-cols-3">
              <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-xs">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/20 border border-accent/35 text-accent-light">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-white">
                    Industrial Grade
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5 leading-normal">
                    Heavy-duty resin bond formulations
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-xs">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 border border-white/20 text-white">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-white">
                    Complete Range
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5 leading-normal">
                    Cutting, grinding &amp; finishing tools
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-xs">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/20 border border-accent/35 text-accent-light">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-white">
                    Multi-Industry
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5 leading-normal">
                    Fabrication, machinery &amp; welding
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Industrial Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-3 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-primary-dark">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/Hero%20Section/industrial_metal_cutting.jpg"
                    alt="Industrial metal cutting and precision grinding with abrasive wheel"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/25 to-transparent" />

                  {/* Bottom Frosted Spec Bar */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/15 bg-primary-dark/85 p-4 backdrop-blur-md shadow-xl">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light">
                          Industrial Performance Lineup
                        </span>
                        <p className="mt-1 font-heading text-sm sm:text-base font-bold text-white">
                          Dura-Kut &bull; Dura-Shine &bull; PreAb
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                        B2B Supply
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Corner Brackets */}
              <div className="pointer-events-none absolute -top-2.5 -left-2.5 h-7 w-7 rounded-tl-lg border-t-2 border-l-2 border-accent" />
              <div className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-7 w-7 rounded-br-lg border-b-2 border-r-2 border-accent" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
