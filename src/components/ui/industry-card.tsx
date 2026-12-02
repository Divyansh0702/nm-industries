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
    <div className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
      {/* Background Image with Fixed Aspect Ratio & Deep Gradient Overlay */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={industry.image}
          alt={industry.title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/70 to-primary/30" />

        <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3 text-white">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-white shadow-sm">
            <IconComponent className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold leading-snug text-white">
            {industry.title}
          </h3>
        </div>
      </div>

      {/* Description & Applications */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <p className="text-sm leading-relaxed text-text-secondary">
          {industry.description}
        </p>

        <div className="mt-4 border-t border-border-light pt-3">
          <div className="flex flex-wrap gap-1.5">
            {industry.applications.map((app) => (
              <span
                key={app}
                className="rounded bg-background-alt px-2.5 py-1 text-xs font-semibold text-text-secondary"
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
