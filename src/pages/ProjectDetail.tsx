import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { projectBySlug, projects } from "@/data/projects";

const ProjectDetail = () => {
  const { slug = "" } = useParams();
  const project = projectBySlug(slug);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
    const tryPlay = () => audio.play().catch(() => {});
    tryPlay();
    // Fallback: play on first user interaction if autoplay blocked
    const onFirst = () => {
      tryPlay();
      window.removeEventListener("pointerdown", onFirst);
      window.removeEventListener("keydown", onFirst);
    };
    window.addEventListener("pointerdown", onFirst);
    window.addEventListener("keydown", onFirst);
    return () => {
      audio.pause();
      window.removeEventListener("pointerdown", onFirst);
      window.removeEventListener("keydown", onFirst);
    };
  }, [slug]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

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

  return (
    <div className="min-h-screen bg-portfolio-bg text-portfolio-text font-body antialiased">
      <audio ref={audioRef} src="/audio/double-take.webm" loop autoPlay />

      {/* Top bar */}
      <div className="fixed top-4 left-0 right-0 z-50 px-4 flex items-center justify-between max-w-[1200px] mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-portfolio-surface/80 border border-portfolio-stroke backdrop-blur px-4 py-2 text-sm hover:text-portfolio-text text-portfolio-muted transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <button
          onClick={() => setMuted((m) => !m)}
          className="inline-flex items-center gap-2 rounded-full bg-portfolio-surface/80 border border-portfolio-stroke backdrop-blur px-4 py-2 text-sm text-portfolio-muted hover:text-portfolio-text transition-colors"
          aria-label={muted ? "Unmute background music" : "Mute background music"}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          {muted ? "Music off" : "Music on"}
        </button>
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
                Visit live site <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Cover */}
      <section className="px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="rounded-3xl overflow-hidden border border-portfolio-stroke bg-portfolio-surface"
        >
          <img src={project.image} alt={project.title} className="w-full h-auto" />
        </motion.div>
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
