import { useInView } from "framer-motion";
import { useRef } from "react";
import { SECTION_VIEWPORT_MARGIN } from "@/lib/animations";

/**
 * Shared helper for scroll-triggered section reveals. Returns a ref to attach
 * to the section container and whether it has entered the viewport (once).
 */
export const useSectionInView = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: SECTION_VIEWPORT_MARGIN });
  return { ref, isInView };
};
