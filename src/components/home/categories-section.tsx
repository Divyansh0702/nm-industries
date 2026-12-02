import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { CategoryCard } from "@/components/ui/category-card";
import { productCategories } from "@/data/categories";

export function CategoriesSection() {
  return (
    <section id="categories" className="py-16 sm:py-20 lg:py-24 bg-background-alt scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Product Range"
          title="Industrial Product Categories"
          subtitle="Explore our comprehensive catalogue of cutting wheels, grinding discs, flap wheels, and surface conditioning tools engineered for industrial performance."
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-stretch">
          {productCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
}
