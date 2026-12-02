import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutPillars } from "@/data/about";

export function WhyNMSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background-alt scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Our Value"
          title="Why NM Industries"
          subtitle="Factual, performance-oriented reasons why industrial operations choose our abrasive products."
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto items-stretch">
          {aboutPillars.map((pillar, index) => {
            const isLast = index === aboutPillars.length - 1;

            return (
              <div
                key={pillar.title}
                className={`flex flex-col justify-between rounded-xl border border-border bg-white p-6 sm:p-8 shadow-xs transition-shadow hover:shadow-md ${
                  isLast ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-foreground">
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
