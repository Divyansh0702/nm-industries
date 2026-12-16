import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { BrandInfo } from "@/types";

interface BrandApplicationSectionProps {
  brand: BrandInfo;
}

export function BrandApplicationSection({ brand }: BrandApplicationSectionProps) {
  return (
    <section className="py-16 sm:py-22 lg:py-26 bg-white scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Industrial Uses"
          title={`Typical Applications for ${brand.name}`}
          subtitle={`Where workshops, fabricators, and manufacturing plants deploy ${brand.name} abrasive solutions.`}
          align="center"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {brand.applications.map((app, index) => (
            <div
              key={index}
              className="flex items-start gap-3.5 rounded-2xl border border-border/90 bg-surface-subtle/50 p-5 shadow-[var(--shadow-sm)] transition-all hover:border-primary/35 hover:bg-white hover:shadow-[var(--shadow-md)]"
            >
              <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <span className="text-sm font-semibold text-foreground leading-snug">
                {app}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
