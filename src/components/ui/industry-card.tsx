import { Flame, Factory, Car, HardHat, Cog, Wrench, LucideIcon } from "lucide-react";
import type { IndustryItem } from "@/types";

interface IndustryCardProps {
  industry: IndustryItem;
}

const iconMap: Record<string, LucideIcon> = {
  Flame,
  Factory,
  Car,
  HardHat,
  Cog,
  Wrench,
};

export function IndustryCard({ industry }: IndustryCardProps) {
  const IconComponent = iconMap[industry.iconName] || Factory;

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/90 bg-white shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[var(--shadow-lg)]">
      {/* Dynamic Industrial Photography Header */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-primary-dark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={industry.image}
          alt={industry.title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary/35 to-transparent" />

        <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-3 text-white">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/95 text-white shadow-md ring-1 ring-white/20 backdrop-blur-xs">
            <IconComponent className="h-5 w-5" />
          </div>
          <h3 className="font-heading text-base sm:text-lg font-bold leading-snug text-white">
            {industry.title}
          </h3>
        </div>
      </div>

      {/* Description & Applications */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <p className="text-sm leading-relaxed text-text-secondary">
          {industry.description}
        </p>

        <div className="mt-5 border-t border-border-light pt-4">
          <div className="flex flex-wrap gap-1.5">
            {industry.applications.map((app) => (
              <span
                key={app}
                className="rounded-full border border-border-light bg-surface-subtle px-2.5 py-1 text-[11px] font-semibold text-text-secondary"
              >
                {app}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
