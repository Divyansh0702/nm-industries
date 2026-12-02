import { cn } from "@/lib/utils";

/* ============================================
   Card Component
   ============================================
   A flexible surface component for content blocks,
   product previews, feature highlights, etc.
   ============================================ */

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Visual style of the card */
  variant?: "default" | "outlined" | "elevated";
  /** Whether the card has hover effects */
  interactive?: boolean;
  /** Removes default padding */
  noPadding?: boolean;
}

const variantStyles: Record<NonNullable<CardProps["variant"]>, string> = {
  default: "bg-surface border border-border-light",
  outlined: "bg-surface border border-border",
  elevated: "bg-surface shadow-md",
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
        "rounded-lg overflow-hidden",
        "transition-shadow duration-[var(--transition-base)]",
        variantStyles[variant],
        interactive && "hover:shadow-lg cursor-pointer",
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
      className={cn("text-lg font-semibold text-foreground", className)}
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
      className={cn("text-sm text-text-secondary", className)}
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
