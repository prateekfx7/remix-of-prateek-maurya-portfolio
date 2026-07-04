import { motion } from "framer-motion";
import { PricingSlider } from "@/components/ui/pricing-slider";
import { GrainOverlay } from "@/components/shared/GrainOverlay";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { useSectionInView } from "@/hooks/use-section-in-view";
import { EASE_OUT } from "@/lib/animations";

const Pricing = () => {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="pricing" className="py-32 px-4 relative overflow-hidden">
      <GrainOverlay />
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background -z-10" />
      
      <div className="container max-w-6xl mx-auto" ref={ref}>
        <SectionHeading
          eyebrow="Pricing"
          title={<>Simple, <span className="text-primary italic">transparent</span> pricing</>}
          description="One price, all the things. Send product, marketing, and transactional emails with flawless deliverability and a design-first approach."
          isInView={isInView}
        />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT }}
        >
          <PricingSlider />
        </motion.div>
        
        <motion.p 
          className="text-center text-sm text-muted-foreground mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          * Pricing may vary based on project requirements. Let's discuss your needs!
        </motion.p>
      </div>
    </section>
  );
};

export default Pricing;
