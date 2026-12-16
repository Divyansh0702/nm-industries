import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { featuredProducts } from "@/data/products";

export function FeaturedProductsSection() {
  return (
    <section id="featured-products" className="py-16 sm:py-22 lg:py-26 bg-white scroll-mt-18">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-14">
          <div>
            <span className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-accent/8 border border-accent/20 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Selected Catalogue
            </span>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Featured Industrial Products
            </h2>
            <p className="mt-3 max-w-2xl text-base text-text-secondary md:text-lg leading-relaxed">
              Proven high-demand abrasive products from our Dura-Kut, Dura-Shine, and PreAb product families.
            </p>
          </div>

          <div className="shrink-0">
            <Link href="/products">
              <Button variant="outline" size="md" className="font-bold">
                <span>View Full Catalogue</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
