import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/animations";
import { Eyebrow } from "@/components/shared/Eyebrow";

interface SectionHeadingProps {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  isInView: boolean;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

/**
 * Centered section header: an eyebrow pill, a display heading and an optional
 * lead paragraph, sharing the site's standard reveal animation.
 */
export const SectionHeading = ({
  eyebrow,
  title,
  description,
  isInView,
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) => (
  <motion.div
    className={cn("text-center mb-20", className)}
    initial={{ opacity: 0, y: 20 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6, ease: EASE_OUT }}
  >
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2
      className={cn(
        "text-4xl md:text-5xl font-display font-bold text-foreground mb-6",
        titleClassName
      )}
    >
      {title}
    </h2>
    {description && (
      <p className={cn("text-lg text-muted-foreground max-w-2xl mx-auto", descriptionClassName)}>
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
