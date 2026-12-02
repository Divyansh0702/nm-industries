import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IndustryCard } from "@/components/ui/industry-card";
import { industriesServed } from "@/data/industries";

export function AboutIndustriesSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Application Sectors"
          title="Industries & Applications"
          subtitle="Abrasive and surface preparation products relevant across demanding fabrication and production sectors."
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {industriesServed.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </div>
      </Container>
    </section>
  );
}
