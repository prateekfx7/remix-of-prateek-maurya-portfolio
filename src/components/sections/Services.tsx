import { motion } from "framer-motion";
import { RevealImageList, type ShowImageListItemProps } from "@/components/ui/reveal-images";
import { GrainOverlay } from "@/components/shared/GrainOverlay";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { useSectionInView } from "@/hooks/use-section-in-view";
import { EASE_OUT } from "@/lib/animations";

const services: ShowImageListItemProps[] = [
  {
    text: "Web Development",
    images: [
      {
        src: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=200&auto=format&fit=crop&q=60",
        alt: "Web Development 1",
      },
      {
        src: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?w=200&auto=format&fit=crop&q=60",
        alt: "Web Development 2",
      },
    ],
  },
  {
    text: "Video Editing",
    images: [
      {
        src: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=200&auto=format&fit=crop&q=60",
        alt: "Video Editing 1",
      },
      {
        src: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=200&auto=format&fit=crop&q=60",
        alt: "Video Editing 2",
      },
    ],
  },
  {
    text: "UI / Visual Design",
    images: [
      {
        src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&auto=format&fit=crop&q=60",
        alt: "UI Design 1",
      },
      {
        src: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=200&auto=format&fit=crop&q=60",
        alt: "UI Design 2",
      },
    ],
  },
  {
    text: "Brand Identity",
    images: [
      {
        src: "https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?w=200&auto=format&fit=crop&q=60",
        alt: "Brand Identity 1",
      },
      {
        src: "https://images.unsplash.com/photo-1567262439850-1d4dc1fefdd0?w=200&auto=format&fit=crop&q=60",
        alt: "Brand Identity 2",
      },
    ],
  },
  {
    text: "Mobile-First",
    images: [
      {
        src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=200&auto=format&fit=crop&q=60",
        alt: "Mobile 1",
      },
      {
        src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=200&auto=format&fit=crop&q=60",
        alt: "Mobile 2",
      },
    ],
  },
  {
    text: "Performance",
    images: [
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&auto=format&fit=crop&q=60",
        alt: "Performance 1",
      },
      {
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&auto=format&fit=crop&q=60",
        alt: "Performance 2",
      },
    ],
  },
];

const Services = () => {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="services" className="py-32 px-4 relative overflow-hidden">
      <GrainOverlay />
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-muted/30 -z-10" />
      
      <div className="container max-w-4xl mx-auto" ref={ref}>
        <SectionHeading
          eyebrow="What I Do"
          title={<>Services tailored for <span className="text-primary italic">your success</span></>}
          description="Comprehensive digital solutions to help your brand thrive in the modern landscape."
          isInView={isInView}
        />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT }}
        >
          <RevealImageList title="Our services" items={services} />
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
