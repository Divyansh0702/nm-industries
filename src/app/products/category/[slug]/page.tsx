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
    <div className="flex flex-col bg-background">
      {/* Category Banner Hero */}
      <section className="relative overflow-hidden bg-primary py-12 sm:py-16 text-white">
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <Container size="wide" className="relative z-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Info */}
            <div className="lg:col-span-8">
              <Breadcrumb
                items={[
                  { label: "Products", href: "/products" },
                  { label: category.name },
                ]}
              />

              <span className="inline-block rounded-md bg-accent/20 border border-accent/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-light mb-3">
                Category Portfolio
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {category.name}
              </h1>

              <p className="mt-4 max-w-2xl text-base text-slate-200 leading-relaxed font-normal">
                {category.description}
              </p>
            </div>

            {/* Right Category Image Banner */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/20 bg-slate-900 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="rounded bg-white/95 px-2.5 py-1 text-xs font-bold text-primary shadow-xs">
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
