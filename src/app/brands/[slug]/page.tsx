import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBrandBySlug, brandFamilies } from "@/data/brands";
import { BrandHero } from "@/components/brands/brand-hero";
import { BrandOverviewSection } from "@/components/brands/brand-overview-section";
import { BrandProductCategoryCard } from "@/components/brands/brand-product-category-card";
import { BrandApplicationSection } from "@/components/brands/brand-application-section";
import { BrandCTASection } from "@/components/brands/brand-cta-section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

interface BrandPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return brandFamilies.map((brand) => ({
    slug: brand.slug,
  }));
}

export async function generateMetadata({
  params,
}: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return {
      title: "Brand Not Found | NM Industries",
    };
  }

  return {
    title: `${brand.name} — ${brand.positioning}`,
    description: brand.description,
  };
}

export default async function BrandDetailPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      {/* 1. Brand Hero */}
      <BrandHero brand={brand} />

      {/* 2. Brand Overview */}
      <BrandOverviewSection brand={brand} />

      {/* 3. Product Range Categories */}
      <section id="product-range" className="py-16 sm:py-20 lg:py-24 bg-background-alt scroll-mt-18">
        <Container size="wide">
          <SectionHeading
            badge="Product Range"
            title={`${brand.name} Category Range`}
            subtitle={`Explore the specific abrasive tools and wheel configurations available under the ${brand.name} family.`}
            align="center"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
            {brand.categories.map((cat) => (
              <BrandProductCategoryCard
                key={cat.id}
                category={cat}
                brandName={brand.name}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Applications */}
      <BrandApplicationSection brand={brand} />

      {/* 5. Direct Enquiry CTA */}
      <BrandCTASection brand={brand} />
    </div>
  );
}
