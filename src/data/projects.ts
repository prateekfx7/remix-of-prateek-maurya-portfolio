import projectAegis from "@/assets/project-aegis.png";
import projectShakti from "@/assets/project-shakti.png";
import projectCityMind from "@/assets/project-citymind.png";
import projectSheShieldMesh from "@/assets/project-sheshield-mesh.png";
import projectSheShieldAI from "@/assets/project-sheshield-ai.png";
import projectReels from "@/assets/project-reels.png";

export type ProjectItem = {
  slug: string;
  title: string;
  tag: "Web" | "Video";
  image: string;
  link: string;
  description: string;
  howItsMade: string[];
  stack?: string[];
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
  },
  {
    slug: "video-edits",
    title: "Video Edits & Reels",
    tag: "Video",
    image: projectReels,
    link: "https://www.instagram.com/prateek.fx/",
    description:
      "A rotating reel of edits — rhythm, color, typography, and timing. Short-form work made for creators and brands, tuned for scroll-stopping impact.",
    howItsMade: [
      "Edited in Premiere Pro with After Effects for typography and motion graphics.",
      "Color-graded for a consistent cinematic palette across a series.",
      "Sound design and beat-matched cuts for maximum retention on Reels and Shorts.",
    ],
    stack: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
