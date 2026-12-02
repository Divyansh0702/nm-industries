import { type ClassValue, clsx } from "clsx";

/**
 * Merge class names with clsx.
 * Provides a clean API for conditional and merged Tailwind classes.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
