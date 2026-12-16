import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutPillars } from "@/data/about";

export function WhyNMSection() {
  return (
    <section className="py-16 sm:py-22 lg:py-26 bg-background-alt scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Our Value"
          title="Why NM Industries"
          subtitle="Factual, performance-oriented reasons why industrial operations choose our abrasive products."
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6 max-w-6xl mx-auto items-stretch">
          {aboutPillars.map((pillar, index) => {
            const spanClass =
              index < 3
                ? "lg:col-span-2"
                : index === 3
                ? "lg:col-span-3"
                : "sm:col-span-2 lg:col-span-3";

            return (
              <div
                key={pillar.title}
                className={`group flex flex-col justify-between rounded-2xl border border-border/90 bg-white p-7 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-lg)] ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-text-muted/70">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {pillar.description}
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
