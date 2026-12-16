import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const overviewCards = [
  {
    index: "01",
    label: "Industrial Abrasive Focus",
    body: "NM Industries focuses on providing abrasive tools designed for material removal, cutting, weld dressing, and surface finishing. Our portfolio encompasses cutting wheels, grinding discs, flap discs, non-woven abrasive conditioning tools, and specialized polishing products.",
  },
  {
    index: "02",
    label: "Cutting & Grinding Solutions",
    body: "We supply bonded abrasive wheels engineered for fast cutting rates and high material-removal efficiency. Our cutting and grinding ranges are built to handle structural carbon steel, stainless steel (INOX), sheet metal, angle iron, and thick-wall industrial pipework.",
  },
  {
    index: "03",
    label: "Surface Finishing Products",
    body: "For blending weld seams, deburring sharp edges, and refining surface profiles, our finishing range provides consistent grain exposure and controlled stock removal. This includes flap discs, surface conditioning wheels, sanding discs, and polishing products.",
  },
  {
    index: "04",
    label: "B2B Customer Requirements",
    body: "We assist commercial fabricators, machine workshops, and industrial distributors with technical product selection, bulk availability, and application-specific abrasive recommendations.",
  },
];

export function CompanyOverviewSection() {
  return (
    <section className="py-16 sm:py-22 lg:py-26 bg-white border-b border-border-light">
      <Container size="wide">
        <SectionHeading
          badge="Company Overview"
          title="Supplying Industrial Abrasive Solutions"
          subtitle="Dedicated to providing reliable abrasive and surface preparation tools for metalworking professionals and industrial operations."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-2 max-w-6xl mx-auto">
          {overviewCards.map((card) => (
            <div
              key={card.index}
              className="group relative rounded-2xl border border-border/90 bg-surface-subtle/50 p-7 sm:p-8 shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-white hover:shadow-[var(--shadow-md)]"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-lg font-bold text-primary">
                  {card.label}
                </h3>
                <span className="font-mono text-xs font-bold text-accent">
                  {card.index}
                </span>
              </div>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-text-secondary">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
