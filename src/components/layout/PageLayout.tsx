import { motion } from "framer-motion";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

/**
 * Shared route layout: animated page transition wrapper with the site navbar,
 * a padded main region for the page content, and the footer.
 */
export const PageLayout = ({ children }: { children: ReactNode }) => (
  <motion.div
    className="min-h-screen bg-background overflow-x-hidden"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
  >
    <Navbar />
    <main className="pt-20">{children}</main>
    <Footer />
  </motion.div>
);

export default PageLayout;
