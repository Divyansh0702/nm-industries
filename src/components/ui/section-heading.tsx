import { cn } from "@/lib/utils";

/* ============================================
   Section Heading Component
   ============================================
   Modern architectural section heading with subtle
   eyebrow pill, crisp Plus Jakarta Sans title, and lead copy.
   ============================================ */

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  badge,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {badge && (
        <span className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-accent/8 border border-accent/20 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {badge}
        </span>
      )}
      <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base text-text-secondary md:text-lg leading-relaxed",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
