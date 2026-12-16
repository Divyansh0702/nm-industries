import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  variant?: "light" | "dark";
}

export function Breadcrumb({ items, variant = "light" }: BreadcrumbProps) {
  const isDark = variant === "dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-2 font-mono text-xs font-medium",
          isDark ? "text-slate-300" : "text-text-muted"
        )}
      >
        <li>
          <Link
            href="/"
            className={cn(
              "flex items-center gap-1.5 transition-colors",
              isDark ? "hover:text-white" : "hover:text-primary"
            )}
          >
            <Home className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center gap-2">
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5",
                  isDark ? "text-slate-500" : "text-border"
                )}
              />
              {isLast || !item.href ? (
                <span
                  className={cn(
                    "font-semibold",
                    isDark ? "text-white" : "text-foreground"
                  )}
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    isDark ? "hover:text-white" : "hover:text-primary"
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
