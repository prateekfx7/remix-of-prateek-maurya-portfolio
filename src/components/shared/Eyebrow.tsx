import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Small pill-shaped label ("eyebrow") shown above section headings.
 */
export const Eyebrow = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <span
    className={cn(
      "inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20",
      className
    )}
  >
    {children}
  </span>
);

export default Eyebrow;
