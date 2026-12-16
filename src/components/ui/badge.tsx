import { cn } from "@/lib/utils";

/* ============================================
   Badge Component
   ============================================
   Small precision pill for categories, brands, statuses.
   ============================================ */

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "accent" | "outline";
  size?: "sm" | "md";
}

const variantStyles: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-slate-100 text-slate-700 border border-slate-200/80",
  primary: "bg-primary/10 text-primary border border-primary/15",
  accent: "bg-accent/10 text-accent border border-accent/20",
  outline: "border border-border bg-white/80 text-text-secondary",
};

const sizeStyles: Record<NonNullable<BadgeProps["size"]>, string> = {
  sm: "px-2.5 py-0.5 text-[11px]",
  md: "px-3 py-1 text-xs",
};

export function Badge({
  variant = "default",
  size = "md",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-semibold tracking-wide",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    />
  );
}
