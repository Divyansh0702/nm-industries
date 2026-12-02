import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { BrandCard } from "@/components/ui/brand-card";
import { brandFamilies } from "@/data/brands";

export function BrandsSection() {
  return (
    <section id="brands" className="py-16 sm:py-20 lg:py-24 bg-background-alt scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Product Families"
          title="Our Brand Portfolio"
          subtitle="NM Industries delivers specialized abrasive performance through distinct, purpose-engineered brand ranges."
          align="center"
        />

        <div className="grid gap-8 md:grid-cols-3 items-stretch">
          {brandFamilies.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      </Container>
    </section>
  );
}
