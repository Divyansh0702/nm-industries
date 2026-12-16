import { cn } from "@/lib/utils";

/* ============================================
   Card Component
   ============================================
   A modern precision surface for content blocks,
   product previews, feature highlights, etc.
   ============================================ */

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outlined" | "elevated";
  interactive?: boolean;
  noPadding?: boolean;
}

const variantStyles: Record<NonNullable<CardProps["variant"]>, string> = {
  default: "bg-surface border border-border-light shadow-[var(--shadow-sm)]",
  outlined: "bg-surface border border-border shadow-[var(--shadow-sm)]",
  elevated: "bg-surface border border-border-light shadow-[var(--shadow-md)]",
};

export function Card({
  variant = "default",
  interactive = false,
  noPadding = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl overflow-hidden",
        "transition-all duration-[var(--transition-base)]",
        variantStyles[variant],
        interactive &&
          "hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-lg)] cursor-pointer",
        !noPadding && "p-5 md:p-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ---- Convenience sub-components ---- */

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-3", className)} {...props} />;
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("font-heading text-lg font-bold text-foreground", className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm text-text-secondary leading-relaxed", className)}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn(className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mt-4 flex items-center gap-3", className)}
      {...props}
    />
  );
}
