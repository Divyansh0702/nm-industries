import {
  Layers,
  ShieldCheck,
  CheckCircle2,
  Settings,
  Headphones,
  LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { valuePropositions } from "@/data/valueProps";

const iconMap: Record<string, LucideIcon> = {
  Layers,
  ShieldCheck,
  CheckCircle2,
  Settings,
  Headphones,
};

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-16 sm:py-22 lg:py-26 bg-background-alt scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Why NM Industries"
          title="Committed to Industrial Reliability"
          subtitle="We focus on dependable abrasive performance, balanced wheel safety, and dedicated technical selection support for workshop and manufacturing demands."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6 items-stretch">
          {valuePropositions.map((vp, index) => {
            const Icon = iconMap[vp.iconName] || CheckCircle2;
            const spanClass =
              index < 3
                ? "lg:col-span-2"
                : index === 3
                ? "lg:col-span-3"
                : "md:col-span-2 lg:col-span-3";

            return (
              <div
                key={vp.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/90 bg-white p-7 sm:p-8 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-lg)] ${spanClass}`}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/8 text-primary ring-1 ring-primary/15 transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-text-muted/70">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-heading text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    {vp.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {vp.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
