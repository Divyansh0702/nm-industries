import { forwardRef } from "react";
import { cn } from "@/lib/utils";

/* ============================================
   Button Component
   ============================================
   Variants: primary, secondary, outline, accent, ghost
   Sizes: sm, md, lg
   ============================================ */

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "accent" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-primary text-text-on-primary shadow-sm hover:bg-primary-light hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:bg-primary-dark",
  secondary:
    "bg-background-alt text-foreground border border-border-light hover:bg-border-light hover:border-border active:bg-border",
  outline:
    "border border-border bg-white text-foreground shadow-2xs hover:border-primary/40 hover:bg-surface-subtle hover:text-primary active:bg-border-light",
  accent:
    "bg-accent text-text-on-accent shadow-sm shadow-accent/20 hover:bg-accent-light hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent/30 active:translate-y-0 active:bg-accent-dark",
  ghost:
    "text-foreground hover:bg-background-alt active:bg-border-light",
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-3.5 text-xs sm:text-sm rounded-lg",
  md: "h-10 px-5 text-sm rounded-lg",
  lg: "h-12 px-7 text-sm sm:text-base rounded-xl",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold tracking-tight",
          "transition-all duration-[var(--transition-fast)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          "disabled:pointer-events-none disabled:opacity-50 disabled:transform-none",
          "cursor-pointer select-none",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, type ButtonProps };
