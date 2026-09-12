import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Volume2, VolumeX, Play, Pause, Maximize2, Sparkles, ArrowUpRight, Film } from "lucide-react";
import { brandVideos, VideoProject, VideoCategory } from "@/data/videoProjects";

const categories: VideoCategory[] = [
  "All",
  "Commercial",
  "3D Motion",
  "Product Reel",
  "Packaging 3D",
  "Motion Graphics",
];

export const CommercialShowcase = () => {
  const [activeCategory, setActiveCategory] = useState<VideoCategory>("All");
  const [activeVideo, setActiveVideo] = useState<VideoProject>(brandVideos[0]);
  const [isHeroMuted, setIsHeroMuted] = useState(true);
  const [isHeroPlaying, setIsHeroPlaying] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  const filteredVideos =
    activeCategory === "All"
      ? brandVideos
      : brandVideos.filter((v) => v.category === activeCategory);

  const handleHeroTogglePlay = () => {
    if (!heroVideoRef.current) return;
    if (heroVideoRef.current.paused) {
      heroVideoRef.current.play();
      setIsHeroPlaying(true);
    } else {
      heroVideoRef.current.pause();
      setIsHeroPlaying(false);
    }
  };

  const handleHeroToggleMute = () => {
    if (!heroVideoRef.current) return;
    const nextMuted = !heroVideoRef.current.muted;
    heroVideoRef.current.muted = nextMuted;
    setIsHeroMuted(nextMuted);
  };

  const handleSelectVideo = (video: VideoProject) => {
    setActiveVideo(video);
    setIsHeroPlaying(true);
    if (heroVideoRef.current) {
      heroVideoRef.current.currentTime = 0;
      heroVideoRef.current.play().catch(() => {});
    }
  };

  return (
    <section id="commercial-videos" className="bg-portfolio-bg py-16 md:py-24 border-t border-portfolio-stroke relative overflow-hidden">
      {/* Subtle radial glow background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-portfolio-stroke" />
              <span className="text-xs text-portfolio-muted uppercase tracking-[0.3em]">
                Video & Motion Projects
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl text-portfolio-text font-light tracking-tight mb-4">
              Commercial & <span className="font-instrument italic">3D motion</span>
            </h2>
            <p className="text-portfolio-muted max-w-xl text-base leading-relaxed">
              Photorealistic 3D product renders, kinetic title sequences, and rhythm-matched
              commercial cuts built for brand launches and visual storytelling.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <Link
              to="/projects/video-edits"
              className="inline-flex items-center gap-2 rounded-full bg-portfolio-surface border border-portfolio-stroke px-5 py-2.5 text-sm text-portfolio-text hover:border-primary/40 hover:bg-portfolio-surface/80 transition-all group"
            >
              <Film className="w-4 h-4 text-primary" />
              <span>Full Video Case Study</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Featured Hero Cinema Player */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative rounded-3xl overflow-hidden border border-portfolio-stroke bg-black/90 shadow-2xl mb-12 group"
        >
          {/* Top Info Bar inside hero */}
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-medium text-white/90">
                <Sparkles className="w-3 h-3 text-amber-400" />
                {activeVideo.category}
              </span>
              <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[11px] text-white/70">
                {activeVideo.resolution}
              </span>
            </div>
            <div className="flex items-center gap-2 pointer-events-auto">
              <button
                onClick={handleHeroToggleMute}
                className="p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white/90 hover:bg-white/20 transition-colors"
                title={isHeroMuted ? "Unmute audio" : "Mute audio"}
                aria-label={isHeroMuted ? "Unmute audio" : "Mute audio"}
              >
                {isHeroMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-primary" />}
              </button>
              <button
                onClick={handleHeroTogglePlay}
                className="p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white/90 hover:bg-white/20 transition-colors"
                title={isHeroPlaying ? "Pause" : "Play"}
                aria-label={isHeroPlaying ? "Pause" : "Play"}
              >
                {isHeroPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              </button>
            </div>
          </div>

          {/* Video element */}
          <div className="w-full flex items-center justify-center bg-black min-h-[360px] md:min-h-[480px] max-h-[640px]">
            <video
              ref={heroVideoRef}
              key={activeVideo.src}
              src={activeVideo.src}
              autoPlay
              loop
              muted={isHeroMuted}
              playsInline
              className={`max-h-[640px] w-auto max-w-full object-contain cursor-pointer transition-opacity duration-500`}
              onClick={handleHeroTogglePlay}
            />
          </div>

          {/* Bottom Overlay Gradient with Metadata */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none">
            <div className="max-w-2xl">
              <h3 className="text-xl md:text-3xl font-light text-white tracking-tight mb-2">
                <span className="font-instrument italic">{activeVideo.title}</span>
              </h3>
              <p className="text-sm md:text-base text-white/70 line-clamp-2 leading-relaxed">
                {activeVideo.subtitle}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-portfolio-text text-portfolio-bg shadow-sm"
                  : "bg-portfolio-surface border border-portfolio-stroke text-portfolio-muted hover:text-portfolio-text hover:border-portfolio-text/30"
              }`}
            >
              {cat}
              {cat === "All" && ` (${brandVideos.length})`}
            </button>
          ))}
        </div>

        {/* Video Grid Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredVideos.map((video, idx) => {
              const isSelected = activeVideo.id === video.id;
              return (
                <motion.div
                  key={video.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  onClick={() => handleSelectVideo(video)}
                  className={`group relative rounded-2xl overflow-hidden border cursor-pointer transition-all duration-300 bg-portfolio-surface ${
                    isSelected
                      ? "border-primary shadow-lg shadow-primary/20 ring-2 ring-primary/40"
                      : "border-portfolio-stroke hover:border-portfolio-text/40 hover:shadow-xl hover:-translate-y-1"
                  }`}
                >
                  <div className="relative aspect-[9/16] bg-black overflow-hidden">
                    <video
                      src={video.src}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onMouseEnter={(e) => {
                        e.currentTarget.play().catch(() => {});
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 0;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                    {/* Category Tag */}
                    <div className="absolute top-2.5 left-2.5 z-10 text-[9px] text-white/90 bg-black/60 backdrop-blur rounded-full px-2 py-0.5 uppercase tracking-wider font-medium">
                      {video.category}
                    </div>

                    {/* Resolution Tag */}
                    <div className="absolute top-2.5 right-2.5 z-10 text-[9px] text-white/70 bg-black/50 backdrop-blur rounded-full px-1.5 py-0.5 font-mono">
                      {video.resolution.includes("4K") ? "4K" : "HD"}
                    </div>

                    {/* Play Hint */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <div className="w-10 h-10 rounded-full bg-portfolio-text text-portfolio-bg flex items-center justify-center shadow-lg">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    </div>

                    {/* Bottom Title */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 pointer-events-none">
                      <h4 className="text-xs font-medium text-white line-clamp-1 leading-snug">
                        {video.title}
                      </h4>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
