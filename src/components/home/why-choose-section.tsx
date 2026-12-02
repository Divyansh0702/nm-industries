import {
  Layers,
  ShieldCheck,
  CheckCircle2,
  Settings,
  Headphones,
  LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { valuePropositions } from "@/data/valueProps";

const iconMap: Record<string, LucideIcon> = {
  Layers,
  ShieldCheck,
  CheckCircle2,
  Settings,
  Headphones,
};

export function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-16 sm:py-20 lg:py-24 bg-background-alt scroll-mt-18">
      <Container size="wide">
        <SectionHeading
          badge="Why NM Industries"
          title="Committed to Industrial Reliability"
          subtitle="We focus on dependable abrasive performance, balanced wheel safety, and dedicated technical selection support for workshop and manufacturing demands."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {valuePropositions.map((vp, index) => {
            const Icon = iconMap[vp.iconName] || CheckCircle2;
            const isLast = index === valuePropositions.length - 1;

            return (
              <div
                key={vp.id}
                className={`flex flex-col justify-between rounded-xl border border-border bg-white p-6 sm:p-8 transition-shadow hover:shadow-md ${
                  isLast ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-foreground">
                    {vp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {vp.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
