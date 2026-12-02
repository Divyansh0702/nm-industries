import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function CompanyOverviewSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface border-b border-border-light">
      <Container size="wide">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            badge="Company Overview"
            title="Supplying Industrial Abrasive Solutions"
            subtitle="Dedicated to providing reliable abrasive and surface preparation tools for metalworking professionals and industrial operations."
            align="center"
          />

          <div className="mt-10 space-y-6 text-base sm:text-lg leading-relaxed text-text-secondary">
            <p className="rounded-xl border border-border bg-white p-6 sm:p-8 shadow-xs">
              <strong className="text-foreground font-bold">Industrial Abrasive Focus:</strong> NM Industries focuses on providing abrasive tools designed for material removal, cutting, weld dressing, and surface finishing. Our portfolio encompasses cutting wheels, grinding discs, flap discs, non-woven abrasive conditioning tools, and specialized polishing products.
            </p>

            <p className="rounded-xl border border-border bg-white p-6 sm:p-8 shadow-xs">
              <strong className="text-foreground font-bold">Cutting & Grinding Solutions:</strong> We supply bonded abrasive wheels engineered for fast cutting rates and high material-removal efficiency. Our cutting and grinding ranges are built to handle structural carbon steel, stainless steel (INOX), sheet metal, angle iron, and thick-wall industrial pipework.
            </p>

            <p className="rounded-xl border border-border bg-white p-6 sm:p-8 shadow-xs">
              <strong className="text-foreground font-bold">Surface Finishing Products:</strong> For blending weld seams, deburring sharp edges, and refining surface profiles, our finishing range provides consistent grain exposure and controlled stock removal. This includes flap discs, surface conditioning wheels, sanding discs, and felt polishing bobs.
            </p>

            <p className="rounded-xl border border-border bg-white p-6 sm:p-8 shadow-xs">
              <strong className="text-foreground font-bold">B2B Customer Requirements:</strong> We assist commercial fabricators, machine workshops, and industrial distributors with technical product selection, bulk availability, and application-specific abrasive recommendations.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
