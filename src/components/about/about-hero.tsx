import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldCheck, Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-24 lg:py-28 text-white">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-36 -left-36 h-96 w-96 rounded-full bg-primary-light/50 blur-3xl pointer-events-none" />

      <Container size="wide" className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading & Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm shadow-xs">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>About NM Industries</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.12]">
              Industrial Abrasive Solutions Built for Performance
            </h1>

            <p className="mt-6 max-w-2xl text-base text-slate-200 sm:text-lg leading-relaxed font-normal">
              NM Industries provides abrasive solutions for cutting, grinding,
              polishing, and surface finishing applications across industrial
              environments.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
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

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/15 pt-8">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-accent-light shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Application Focused</h4>
                  <p className="text-xs text-slate-300 mt-1">Engineered for workpiece compatibility</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Layers className="h-5 w-5 text-white shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">Multi-Brand Range</h4>
                  <p className="text-xs text-slate-300 mt-1">Dura-Kut, Dura-Shine & PreAb</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-accent-light shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">B2B Product Support</h4>
                  <p className="text-xs text-slate-300 mt-1">Guidance on grain & wheel specs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/5 p-2.5 shadow-2xl backdrop-blur-xs">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/hero-industrial.jpg"
                    alt="NM Industries industrial abrasives and precision grinding tools"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/20 bg-primary/95 p-4 backdrop-blur-md shadow-lg">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-accent-light">
                      Industrial Product Portfolio
                    </span>
                    <p className="text-sm font-bold text-white mt-0.5">
                      Cutting • Grinding • Finishing
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-3 -left-3 h-6 w-6 border-t-2 border-l-2 border-accent" />
              <div className="absolute -bottom-3 -right-3 h-6 w-6 border-b-2 border-r-2 border-accent" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
