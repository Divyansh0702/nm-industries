import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { productExpertiseList } from "@/data/about";

export function ProductExpertiseSection() {
  return (
    <section className="py-16 sm:py-22 lg:py-26 bg-background-alt scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Core Competencies"
          title="Product Expertise"
          subtitle="Our abrasive tools are purpose-engineered across five core mechanical operations."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6 items-stretch">
          {productExpertiseList.map((item, index) => {
            const spanClass =
              index < 3
                ? "lg:col-span-2"
                : index === 3
                ? "lg:col-span-3"
                : "md:col-span-2 lg:col-span-3";

            return (
              <div
                key={item.id}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border/90 bg-white shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-lg)] ${spanClass}`}
              >
                {/* Studio Product Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden studio-stage border-b border-border-light p-5">
                  <div className="pointer-events-none absolute inset-0 studio-grid-light opacity-70" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="relative z-10 h-full w-full object-contain object-center mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3.5 left-4 z-20">
                    <span className="rounded-full border border-border bg-white/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-primary shadow-2xs">
                      Operation 0{index + 1}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-heading text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>

                    <div className="mt-5 border-t border-border-light pt-4 space-y-2.5">
                      {item.features.map((feat) => (
                        <div
                          key={feat}
                          className="flex items-start gap-2.5 text-xs font-semibold text-foreground"
                        >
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
