import projectAegis from "@/assets/project-aegis.png";
import projectShakti from "@/assets/project-shakti.png";
import projectCityMind from "@/assets/project-citymind.png";
import projectSheShieldMesh from "@/assets/project-sheshield-mesh.png";
import projectSheShieldAI from "@/assets/project-sheshield-ai.png";
import projectReels from "@/assets/project-reels.png";
import projectPariksha from "@/assets/project-aipariksha.png";
import projectScribe from "@/assets/project-scribe-txt.png";
import projectExtremeAerobics from "@/assets/project-extreme-aerobics.png";

export type ProjectItem = {
  slug: string;
  title: string;
  tag: "Web" | "Video";
  image: string;
  link: string;
  description: string;
  howItsMade: string[];
  stack?: string[];
  color?: string;
};

export const projects: ProjectItem[] = [
  {
    slug: "aegis",
    title: "Aegis",
    tag: "Web",
    image: projectAegis,
    link: "https://aegis-prateekfx.vercel.app/",
    description:
      "Aegis is an AI-powered predictive intelligence platform built for secure, air-gapped MPLS and enterprise networks. It forecasts failures before they hit production, keeping mission-critical systems at 99.99% uptime with zero external egress.",
    howItsMade: [
      "Designed a bold editorial hero with oversized typography layered over full-bleed motion imagery to feel enterprise-serious yet modern.",
      "Built with React and Tailwind, using GSAP for scroll-triggered reveals and a fixed pill navigation.",
      "Data cards and stat callouts animate on scroll to communicate uptime, MTTR, and egress metrics at a glance.",
    ],
    stack: ["React", "Tailwind", "GSAP", "Framer Motion"],
    color: "from-cyan-500/20 to-blue-500/20",
  },
  {
    slug: "pariksha-ai",
    title: "Pariksha AI",
    tag: "Web",
    image: projectPariksha,
    link: "https://aipariksha.vercel.app/",
    description:
      "Pariksha AI is a comprehensive AI competency ecosystem for India's Official Statistical System (MoSPI), featuring diagnostic skill gap audits, Ebbinghaus retention decay tracking, practical simulation labs, and verified promotion readiness.",
    howItsMade: [
      "Engineered an Ebbinghaus mathematical skill decay engine that tracks retention fading over time and powers 1-click micro-learning flash drills.",
      "Developed practical MoSPI simulation labs with authentic datasets (NSSO, informal sector GVA imputation) and automated 3-tier AI grading rubrics.",
      "Created cryptographic Skill Evidence Passports with SHA-256 verification hashes, APAR promotion review dossiers, and multi-cadre benchmark radars.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini AI", "Framer Motion"],
    color: "from-orange-500/20 to-amber-500/20",
  },
  {
    slug: "scribe-txt",
    title: "scribe.txt",
    tag: "Web",
    image: projectScribe,
    link: "https://scribe-txt.vercel.app/",
    description:
      "scribe.txt turns any video or audio into clean, highly accurate text in seconds. Powered by Groq Whisper AI, it transcribes 40+ languages with timestamped output and 1-click exports to TXT, SRT, and VTT.",
    howItsMade: [
      "Designed a lively neo-brutalist user experience with interactive stickers, responsive media dropzones, and instant YouTube/Reel URL ingestion.",
      "Implemented high-speed speech-to-text inference with Groq Whisper cloud AI for near-instantaneous transcription across 40+ languages.",
      "Built multi-format subtitle and transcript export generators (TXT, SRT, VTT) with copy-to-clipboard workflows.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Groq Whisper", "Web Audio"],
    color: "from-indigo-500/20 to-blue-500/20",
  },
  {
    slug: "extreme-aerobics",
    title: "Extreme Aerobics",
    tag: "Web",
    image: projectExtremeAerobics,
    link: "https://extremeaerobicsclasses.vercel.app/",
    description:
      "Extreme Aerobics Classes & Personal Fitness Center delivers elite high-intensity aerobics, dedicated personal fitness coaching, and explosive athletic conditioning with an energetic web platform.",
    howItsMade: [
      "Crafted a sleek, dark-mode visual identity with bold editorial typography, luminous accent gradients, and fluid scroll animations.",
      "Built interactive class rosters, master trainer spotlights, studio schedule matrices, and direct booking flows.",
      "Engineered a mobile-first, responsive experience optimized for rapid loading and effortless class reservation.",
    ],
    stack: ["React", "Tailwind CSS", "Vite", "Framer Motion"],
    color: "from-rose-500/20 to-orange-500/20",
  },
  {
    slug: "shakti-ai",
    title: "Shakti AI",
    tag: "Web",
    image: projectShakti,
    link: "https://shaktiai.vercel.app/",
    description:
      "Shakti AI is a modern AI product landing focused on clarity and conversion. The layout guides users from problem to product with smooth motion and a distinctive visual identity.",
    howItsMade: [
      "Crafted a clean hero, feature grid, and pricing flow with a consistent type scale.",
      "Motion via Framer Motion for section reveals and interactive card hovers.",
      "Deployed on Vercel with an optimized image pipeline.",
    ],
    stack: ["React", "Tailwind", "Framer Motion", "Vercel"],
    color: "from-violet-500/20 to-indigo-500/20",
  },
  {
    slug: "citymind-ai",
    title: "CityMind AI",
    tag: "Web",
    image: projectCityMind,
    link: "https://citymindaii.vercel.app/",
    description:
      "CityMind AI reimagines urban intelligence — a product concept that turns city data into actionable, human-friendly insights for citizens and civic teams.",
    howItsMade: [
      "Editorial layout with a strong grid, mixing serif display type and a soft neutral palette.",
      "Interactive dashboards mocked with static components to communicate the vision quickly.",
      "Built with a component-first React setup and Tailwind tokens for theming.",
    ],
    stack: ["React", "Tailwind", "TypeScript"],
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    slug: "sheshield-mesh",
    title: "SheShield Mesh",
    tag: "Web",
    image: projectSheShieldMesh,
    link: "https://sheshieldmesh.vercel.app/",
    description:
      "SheShield Mesh is an offline-first safety mesh network that keeps emergency SOS alerts alive without internet — building a future where safety works everywhere.",
    howItsMade: [
      "Elegant editorial hero with a large serif italic accent to give a warm, human tone to a serious topic.",
      "Section-by-section storytelling: Problem → Solution → Features → Tech → Impact.",
      "Prototype CTA linked directly to an interactive walk-through of the mesh flow.",
    ],
    stack: ["React", "Tailwind", "Framer Motion"],
    color: "from-purple-500/20 to-indigo-500/20",
  },
  {
    slug: "sheshield-ai",
    title: "She Shield AI",
    tag: "Web",
    image: projectSheShieldAI,
    link: "https://sheshieldai.vercel.app/",
    description:
      "She Shield AI helps women feel safer everywhere — with intelligent threat detection, real-time SOS alerts, and a trusted guardian network that's always one tap away.",
    howItsMade: [
      "Soft pink brand system with a rounded pill navigation and radial glow imagery for a warm, protective feel.",
      "Hero pairs a bold sans display headline with a trust badge and quick feature tiles (AI on-device, E2E encrypted, 24/7 guardians).",
      "Sections built as reusable React components with Tailwind design tokens.",
    ],
    stack: ["React", "Tailwind", "TypeScript"],
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    slug: "video-edits",
    title: "Commercial Motion & 3D Edits",
    tag: "Video",
    image: projectReels,
    link: "https://www.instagram.com/prateek.fx/",
    description:
      "A curated suite of high-end commercial video projects, 3D product animations, kinetic title sequences, and social launch reels crafted for modern brands and product launches.",
    howItsMade: [
      "Modeled and rendered photorealistic 3D product packaging, liquid fluid dynamics, and procedural materials using Blender, Cinema 4D, and Octane.",
      "Composited cinematic lighting, depth passes, particle simulations, and kinetic typography in After Effects.",
      "Custom sound design and beat-matched pacing in Premiere Pro with high-dynamic-range color grading in DaVinci Resolve.",
      "Produced multi-format deliverables spanning 16:9 widescreen 4K cinema trailers to high-retention 9:16 vertical social reels.",
    ],
    stack: ["Cinema 4D", "Blender", "After Effects", "Premiere Pro", "DaVinci Resolve", "Octane Render"],
    color: "from-amber-500/20 to-rose-500/20",
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
