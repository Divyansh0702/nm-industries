import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { BrandInfo } from "@/types";

interface BrandOverviewSectionProps {
  brand: BrandInfo;
}

export function BrandOverviewSection({ brand }: BrandOverviewSectionProps) {
  return (
    <section className="py-16 sm:py-22 lg:py-26 bg-white border-b border-border-light">
      <Container size="wide">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            badge={`${brand.name} Overview`}
            title={`About ${brand.name} Products`}
            subtitle="Engineered to meet specific industrial material processing challenges."
            align="center"
          />

          <div className="mt-8 space-y-4 text-base sm:text-lg leading-relaxed text-text-secondary">
            {brand.overview.map((paragraph, index) => (
              <p
                key={index}
                className="rounded-2xl bg-surface-subtle p-6 sm:p-7 border border-border-light shadow-2xs"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="text-center font-mono text-xs font-bold uppercase tracking-[0.16em] text-text-muted mb-6">
              Core Technical Strengths
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {brand.specialty.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-center rounded-2xl border border-border bg-white p-5 text-center font-heading text-sm font-bold text-primary shadow-[var(--shadow-sm)]"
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
