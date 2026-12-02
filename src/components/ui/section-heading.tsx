import { cn } from "@/lib/utils";

/* ============================================
   Section Heading Component
   ============================================
   Reusable heading block with optional subtitle,
   badge, and alignment control.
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
        "mb-10 md:mb-14",
        align === "center" && "text-center",
        className
      )}
    >
      {badge && (
        <span className="mb-3 inline-block rounded-md bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
          {badge}
        </span>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-text-secondary md:text-lg mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
