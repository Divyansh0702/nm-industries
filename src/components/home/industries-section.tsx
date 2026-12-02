import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IndustryCard } from "@/components/ui/industry-card";
import { industriesServed } from "@/data/industries";

export function IndustriesSection() {
  return (
    <section id="industries" className="py-16 sm:py-20 lg:py-24 bg-surface scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Applications & Sectors"
          title="Industries Served"
          subtitle="Our abrasives, cutting wheels, and finishing tools are designed to meet the rigorous application demands across core manufacturing and fabrication sectors."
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
