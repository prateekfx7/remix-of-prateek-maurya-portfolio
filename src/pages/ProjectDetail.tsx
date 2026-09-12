import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Volume2, VolumeX, Play, Pause, Sparkles } from "lucide-react";
import { useState, useRef } from "react";
import { projectBySlug, projects } from "@/data/projects";
import { brandVideos, VideoProject, VideoCategory } from "@/data/videoProjects";

const videoCategories: VideoCategory[] = [
  "All",
  "Commercial",
  "3D Motion",
  "Product Reel",
  "Packaging 3D",
  "Motion Graphics",
];

const ProjectDetail = () => {
  const { slug = "" } = useParams();
  const project = projectBySlug(slug);

  const isVideoProject = project?.slug === "video-edits";
  const [selectedVideo, setSelectedVideo] = useState<VideoProject>(brandVideos[0]);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [activeCategory, setActiveCategory] = useState<VideoCategory>("All");
  const detailVideoRef = useRef<HTMLVideoElement>(null);

  if (!project) {
    return (
      <div className="min-h-screen bg-portfolio-bg text-portfolio-text flex items-center justify-center">
        <div className="text-center">
          <p className="text-portfolio-muted mb-4">Project not found.</p>
          <Link to="/" className="underline">Go home</Link>
        </div>
      </div>
    );
  }

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  const filteredVideos =
    activeCategory === "All"
      ? brandVideos
      : brandVideos.filter((v) => v.category === activeCategory);

  const togglePlay = () => {
    if (!detailVideoRef.current) return;
    if (detailVideoRef.current.paused) {
      detailVideoRef.current.play();
      setIsVideoPlaying(true);
    } else {
      detailVideoRef.current.pause();
      setIsVideoPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!detailVideoRef.current) return;
    const nextMuted = !detailVideoRef.current.muted;
    detailVideoRef.current.muted = nextMuted;
    setIsVideoMuted(nextMuted);
  };

  const selectVideo = (v: VideoProject) => {
    setSelectedVideo(v);
    setIsVideoPlaying(true);
    if (detailVideoRef.current) {
      detailVideoRef.current.currentTime = 0;
      detailVideoRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-portfolio-bg text-portfolio-text font-body antialiased">
      {/* Top bar */}
      <div className="fixed top-4 left-0 right-0 z-50 px-4 flex items-center max-w-[1200px] mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-portfolio-surface/80 border border-portfolio-stroke backdrop-blur px-4 py-2 text-sm hover:text-portfolio-text text-portfolio-muted transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
      </div>


      {/* Hero */}
      <section className="pt-28 pb-12 px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-portfolio-stroke" />
            <span className="text-xs text-portfolio-muted uppercase tracking-[0.3em]">{project.tag} Project</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-portfolio-text font-light tracking-tight mb-6">
            <span className="font-instrument italic">{project.title}</span>
          </h1>
          <p className="text-lg md:text-xl text-portfolio-text/80 max-w-2xl leading-relaxed">
            {project.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="relative inline-flex items-center gap-2 group"
            >
              <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative inline-flex items-center gap-2 bg-portfolio-text text-portfolio-bg rounded-full px-6 py-3 text-sm">
                {isVideoProject ? "Instagram Profile" : "Visit live site"} <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Media Showcase (Video Cinema vs Static Cover) */}
      <section className="px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto">
        {isVideoProject ? (
          <div>
            {/* Main Video Cinema Screen */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative rounded-3xl overflow-hidden border border-portfolio-stroke bg-black shadow-2xl mb-8 group"
            >
              {/* Controls bar overlay */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-medium text-white/90">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    {selectedVideo.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[11px] text-white/70">
                    {selectedVideo.resolution}
                  </span>
                </div>
                <div className="flex items-center gap-2 pointer-events-auto">
                  <button
                    onClick={toggleMute}
                    className="p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white/90 hover:bg-white/20 transition-colors"
                    title={isVideoMuted ? "Unmute sound" : "Mute sound"}
                  >
                    {isVideoMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-primary" />}
                  </button>
                  <button
                    onClick={togglePlay}
                    className="p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white/90 hover:bg-white/20 transition-colors"
                    title={isVideoPlaying ? "Pause" : "Play"}
                  >
                    {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>
                </div>
              </div>

              {/* Video Element */}
              <div className="w-full flex items-center justify-center bg-black min-h-[380px] md:min-h-[520px] max-h-[720px]">
                <video
                  ref={detailVideoRef}
                  key={selectedVideo.src}
                  src={selectedVideo.src}
                  autoPlay
                  loop
                  muted={isVideoMuted}
                  playsInline
                  className="max-h-[720px] w-auto max-w-full object-contain cursor-pointer"
                  onClick={togglePlay}
                />
              </div>

              {/* Info overlay */}
              <div className="p-6 md:p-8 bg-portfolio-surface border-t border-portfolio-stroke flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-light text-portfolio-text tracking-tight mb-1">
                    <span className="font-instrument italic">{selectedVideo.title}</span>
                  </h3>
                  <p className="text-sm text-portfolio-muted max-w-xl">{selectedVideo.subtitle}</p>
                </div>
                <span className="text-xs text-portfolio-muted font-mono px-3 py-1 rounded-full border border-portfolio-stroke w-fit">
                  {selectedVideo.resolution}
                </span>
              </div>
            </motion.div>

            {/* Video Projects Gallery */}
            <div className="mb-12">
              <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                <div className="text-xs text-portfolio-muted uppercase tracking-[0.3em]">
                  Brand Video Projects ({brandVideos.length})
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
                  {videoCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        activeCategory === cat
                          ? "bg-portfolio-text text-portfolio-bg"
                          : "bg-portfolio-surface border border-portfolio-stroke text-portfolio-muted hover:text-portfolio-text"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 md:gap-4">
                <AnimatePresence mode="popLayout">
                  {filteredVideos.map((v) => {
                    const isCurrent = selectedVideo.id === v.id;
                    return (
                      <motion.div
                        key={v.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        onClick={() => selectVideo(v)}
                        className={`group relative rounded-2xl overflow-hidden border cursor-pointer transition-all bg-black ${
                          isCurrent
                            ? "border-primary ring-2 ring-primary/40 shadow-lg shadow-primary/20"
                            : "border-portfolio-stroke hover:border-portfolio-text/40 hover:-translate-y-1"
                        }`}
                      >
                        <div className="relative aspect-[9/16] overflow-hidden">
                          <video
                            src={v.src}
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                            onMouseLeave={(e) => {
                              e.currentTarget.pause();
                              e.currentTarget.currentTime = 0;
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
                          <div className="absolute top-2 left-2 text-[9px] text-white/90 bg-black/60 backdrop-blur rounded-full px-2 py-0.5 uppercase tracking-wider">
                            {v.category}
                          </div>
                          <div className="absolute bottom-2 left-2 right-2">
                            <h4 className="text-xs font-medium text-white line-clamp-1">{v.title}</h4>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="rounded-3xl overflow-hidden border border-portfolio-stroke bg-portfolio-surface"
          >
            <img src={project.image} alt={project.title} className="w-full h-auto" />
          </motion.div>
        )}
      </section>

      {/* Details */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto grid md:grid-cols-3 gap-10 md:gap-16">
        <div>
          <div className="text-xs text-portfolio-muted uppercase tracking-[0.3em] mb-4">Overview</div>
          <p className="text-portfolio-text/80 leading-relaxed">{project.description}</p>
          {project.stack && (
            <div className="mt-8">
              <div className="text-xs text-portfolio-muted uppercase tracking-[0.3em] mb-3">Stack</div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="text-xs rounded-full border border-portfolio-stroke px-3 py-1 text-portfolio-muted">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="md:col-span-2">
          <div className="text-xs text-portfolio-muted uppercase tracking-[0.3em] mb-4">How it's made</div>
          <ol className="space-y-6">
            {project.howItsMade.map((step, i) => (
              <li key={i} className="flex gap-5">
                <span className="font-instrument italic text-3xl text-portfolio-text/60 leading-none w-10 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-portfolio-text/85 leading-relaxed pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* More projects */}
      <section className="pb-24 px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-8 h-px bg-portfolio-stroke" />
          <span className="text-xs text-portfolio-muted uppercase tracking-[0.3em]">More Work</span>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {others.map((p) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="group relative bg-portfolio-surface border border-portfolio-stroke rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-portfolio-bg/70 backdrop-blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="inline-flex items-center gap-2 bg-portfolio-text text-portfolio-bg rounded-full px-4 py-2 text-sm">
                  View — <span className="font-instrument italic">{p.title}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
