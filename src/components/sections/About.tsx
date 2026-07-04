import { motion } from "framer-motion";
import { User, Target, Zap } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";
import { GrainOverlay } from "@/components/shared/GrainOverlay";
import { useSectionInView } from "@/hooks/use-section-in-view";
import { EASE_OUT } from "@/lib/animations";

const About = () => {
  const { ref, isInView } = useSectionInView();

  const features = [
    {
      icon: User,
      title: "Personal Approach",
      description: "I work closely with each client to understand their unique vision."
    },
    {
      icon: Target,
      title: "Result-Driven",
      description: "Every project is crafted to achieve measurable outcomes."
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quality work delivered on time, every time."
    }
  ];

  return (
    <section id="about" className="py-32 px-4 relative overflow-hidden">
      <GrainOverlay />
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/30 to-transparent -z-10" />
      
      <div className="container max-w-6xl mx-auto" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          >
            <div className="relative">
              <div className="bg-card rounded-3xl p-8 shadow-card border border-border/50">
                <img 
                  src={profilePhoto}
                  alt="Prateek Maurya"
                  className="w-full h-96 object-cover object-top rounded-2xl"
                />
              </div>
              
              {/* Decorative elements */}
              <motion.div 
                className="absolute -z-10 top-8 -left-8 w-full h-full bg-primary/10 rounded-3xl"
                animate={{ rotate: [0, 2, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
          
          {/* Right - Content */}
          <div>
            <motion.span
              className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE_OUT }}
            >
              About Me
            </motion.span>
            
            <motion.h2
              className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
            >
              Crafting digital
              <br />
              <span className="text-primary italic">experiences</span> that matter
            </motion.h2>
            
            <motion.p
              className="text-lg text-muted-foreground mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT }}
            >
              Hi, I'm <span className="text-foreground font-semibold">Prateek Maurya</span>. 
              I specialize in building modern websites and editing engaging videos that are 
              clean, purposeful, and result-driven. I work closely with clients to understand 
              their vision and transform it into digital products that look professional and 
              perform well.
            </motion.p>
            
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border/50 hover:shadow-card transition-all duration-300"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1, ease: EASE_OUT }}
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
