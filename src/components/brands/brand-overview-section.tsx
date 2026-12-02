import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { BrandInfo } from "@/types";

interface BrandOverviewSectionProps {
  brand: BrandInfo;
}

export function BrandOverviewSection({ brand }: BrandOverviewSectionProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface border-b border-border-light">
      <Container size="wide">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            badge={`${brand.name} Overview`}
            title={`About ${brand.name} Products`}
            subtitle="Engineered to meet specific industrial material processing challenges."
            align="center"
          />

          <div className="mt-8 space-y-6 text-base sm:text-lg leading-relaxed text-text-secondary">
            {brand.overview.map((paragraph, index) => (
              <p key={index} className="rounded-lg bg-background-alt p-6 border border-border-light">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Specialty Pillars */}
          <div className="mt-12">
            <h3 className="text-center text-sm font-bold uppercase tracking-wider text-text-muted mb-6">
              Core Technical Strengths
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {brand.specialty.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-center rounded-lg border border-border bg-white p-4 text-center font-bold text-foreground shadow-xs"
                >
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
