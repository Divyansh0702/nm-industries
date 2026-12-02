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
    "bg-primary text-text-on-primary hover:bg-primary-light active:bg-primary-dark",
  secondary:
    "bg-background-alt text-foreground hover:bg-border-light active:bg-border",
  outline:
    "border border-border text-foreground hover:bg-background-alt active:bg-border-light",
  accent:
    "bg-accent text-text-on-accent hover:bg-accent-light active:bg-accent-dark",
  ghost:
    "text-foreground hover:bg-background-alt active:bg-border-light",
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3 text-base",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold",
          "rounded-md transition-colors duration-[var(--transition-fast)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          "disabled:pointer-events-none disabled:opacity-50",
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
