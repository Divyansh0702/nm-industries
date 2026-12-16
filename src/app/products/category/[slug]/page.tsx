import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Breadcrumb } from "@/components/catalogue/breadcrumb";
import { ProductCatalogueView } from "@/components/catalogue/product-catalogue-view";
import { productCategories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory, products } from "@/data/products";

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return productCategories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found | NM Industries",
    };
  }

  return {
    title: `${category.name} | Industrial Abrasive Catalogue`,
    description: category.description,
  };
}

export default async function CategoryDetailPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category.slug);

  return (
    <div className="flex flex-col bg-background-alt">
      {/* Category Banner Hero */}
      <section className="relative overflow-hidden bg-primary py-12 sm:py-16 text-white">
        <div className="pointer-events-none absolute inset-0 industrial-grid-bg" />
        <div className="pointer-events-none absolute -top-36 -right-36 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

        <Container size="wide" className="relative z-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Info */}
            <div className="lg:col-span-8">
              <Breadcrumb
                variant="dark"
                items={[
                  { label: "Products", href: "/products" },
                  { label: category.name },
                ]}
              />

              <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/40 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-light">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
                Category Portfolio
              </span>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {category.name}
              </h1>

              <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed font-normal">
                {category.description}
              </p>
            </div>

            {/* Right Category Studio Banner */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/20 studio-stage p-4 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-contain object-center mix-blend-multiply"
                />
                <div className="absolute top-3 right-3">
                  <span className="rounded-full bg-primary px-3 py-1 font-mono text-[11px] font-bold text-white shadow-sm">
                    {categoryProducts.length} Available Models
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Category Products Area */}
      <section className="py-12 sm:py-16">
        <Container size="wide">
          <ProductCatalogueView
            initialProducts={products}
            categories={productCategories}
            initialCategory={category.slug}
          />
        </Container>
      </section>
    </div>
  );
}
