import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import projectShakti from "@/assets/project-shakti.png";
import projectReels from "@/assets/project-reels.png";
import projectAegis from "@/assets/project-aegis.png";
import projectSheShield from "@/assets/project-sheshield.png";

const projects = [
  {
    title: "Aegis",
    description: "AI-powered predictive intelligence for secure, air-gapped MPLS and enterprise networks.",
    tag: "Web",
    image: projectAegis,
    color: "from-cyan-500/20 to-blue-500/20",
    link: "https://aegis-prateekfx.vercel.app/"
  },
  {
    title: "Shakti AI",
    description: "AI-powered platform with modern design and seamless user experience.",
    tag: "Web",
    image: projectShakti,
    color: "from-violet-500/20 to-indigo-500/20",
    link: "https://shaktiai.vercel.app/"
  },
  {
    title: "SheShield Mesh",
    description: "Offline-first safety mesh network that keeps emergency SOS alerts alive without internet.",
    tag: "Web",
    image: projectSheShield,
    color: "from-purple-500/20 to-indigo-500/20",
    link: "https://sheshieldmesh.vercel.app/"
  },
  {
    title: "Video Edits & Reels",
    description: "Professional video editing, motion graphics, and social media content.",
    tag: "Video",
    image: projectReels,
    color: "from-pink-500/20 to-rose-500/20",
    link: "https://www.instagram.com/prateek.fx/"
  },
];

const filters = ["All", "Web", "Video"];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.tag === activeFilter);

  return (
    <section id="projects" className="py-32 px-4 relative overflow-hidden">
      {/* Grainy texture overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-10 opacity-[0.35] dark:opacity-[0.25]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          mixBlendMode: 'overlay'
        }}
      />
      <div className="container max-w-6xl mx-auto" ref={ref}>
        <motion.div 
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
              Featured Work
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Projects that <span className="text-primary italic">speak</span>
            </h2>
          </div>
          
          {/* Filter buttons */}
          <div className="flex gap-2">
            {filters.map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {filter}
              </motion.button>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <Card className="group overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-elevated cursor-pointer">
                  <div className="relative overflow-hidden">
                    <motion.div 
                      className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10`}
                    />
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-56 object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span className={`absolute top-4 left-4 z-20 px-3 py-1.5 rounded-full text-xs font-semibold ${
                      project.tag === "Web" 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-foreground text-background"
                    }`}>
                      {project.tag}
                    </span>
                    
                    {/* Hover overlay */}
                    <motion.div 
                      className="absolute inset-0 bg-foreground/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                      initial={false}
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1.1 }}
                        className="w-14 h-14 rounded-full bg-primary flex items-center justify-center"
                      >
                        <ArrowUpRight className="w-6 h-6 text-primary-foreground" />
                      </motion.div>
                    </motion.div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </CardContent>
                </Card>
              </a>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button variant="outline" size="lg" className="group">
            View All Projects
            <ExternalLink className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
