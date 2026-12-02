import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { featuredProducts } from "@/data/products";

export function FeaturedProductsSection() {
  return (
    <section id="featured-products" className="py-16 sm:py-20 lg:py-24 bg-surface scroll-mt-18">
      <Container size="wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 md:mb-14">
          <div>
            <span className="mb-3 inline-block rounded-md bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
              Selected Catalogue
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Featured Industrial Products
            </h2>
            <p className="mt-3 max-w-2xl text-base text-text-secondary">
              Proven high-demand abrasive products from our Dura-Kut, Dura-Shine, and PreAb product families.
            </p>
          </div>

          <div className="mt-5 md:mt-0">
            <Link href="/products">
              <Button variant="outline" size="sm" className="font-semibold">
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
