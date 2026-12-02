import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { productExpertiseList } from "@/data/about";

export function ProductExpertiseSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background-alt scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Core Competencies"
          title="Product Expertise"
          subtitle="Our abrasive tools are purpose-engineered across five core mechanical operations."
          align="center"
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {productExpertiseList.map((item, index) => {
            const isLast = index === productExpertiseList.length - 1;

            return (
              <div
                key={item.id}
                className={`group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:border-primary/40 hover:shadow-lg ${
                  isLast ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="rounded bg-white/95 px-2.5 py-1 text-xs font-bold text-primary shadow-xs">
                      Operation {index + 1}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>

                    <div className="mt-5 border-t border-border-light pt-4 space-y-2">
                      {item.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2 text-xs font-semibold text-foreground">
                          <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
