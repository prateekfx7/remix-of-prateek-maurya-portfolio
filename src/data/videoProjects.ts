export type VideoCategory =
  | "All"
  | "Commercial"
  | "3D Motion"
  | "Product Reel"
  | "Packaging 3D"
  | "Motion Graphics"
  | "UI Motion";

export type VideoProject = {
  id: string;
  src: string;
  title: string;
  category: "Commercial" | "3D Motion" | "Product Reel" | "Packaging 3D" | "Motion Graphics" | "UI Motion";
  subtitle: string;
  aspectRatio: "16/9" | "9/16";
  resolution: string;
  featured?: boolean;
};

export const brandVideos: VideoProject[] = [
  {
    id: "final-trailer",
    src: "/videos/projects/final-trailer.mp4",
    title: "Final Cinematic Trailer",
    category: "Commercial",
    subtitle: "Widescreen 4K cinematic showreel featuring high-impact sound design, kinetic title sequences, and editorial pacing.",
    aspectRatio: "16/9",
    resolution: "4K UHD",
    featured: true,
  },
  {
    id: "final-atom-reel",
    src: "/videos/projects/final-atom-reel.mp4",
    title: "Atom — Dynamic Product Reel",
    category: "Product Reel",
    subtitle: "High-tempo product commercial tuned with kinetic typography and beat-matched cuts.",
    aspectRatio: "9/16",
    resolution: "1080p 60fps",
    featured: true,
  },
  {
    id: "cold-coffee-final",
    src: "/videos/projects/cold-coffee-final.mp4",
    title: "Cold Coffee — 3D Motion & Fluid",
    category: "3D Motion",
    subtitle: "Ultra-detailed 4K 3D beverage render with dynamic fluid simulations and studio lighting.",
    aspectRatio: "9/16",
    resolution: "4K UHD",
    featured: true,
  },
  {
    id: "strawberry-final",
    src: "/videos/projects/strawberry-final.mp4",
    title: "Strawberry — Flavor Burst",
    category: "3D Motion",
    subtitle: "Vibrant 3D product motion graphics with organic particle dynamics and lighting.",
    aspectRatio: "9/16",
    resolution: "1080p 60fps",
  },
  {
    id: "unflavoured-final",
    src: "/videos/projects/unflavoured-final.mp4",
    title: "Unflavoured — Pure Formulation",
    category: "3D Motion",
    subtitle: "Clean, minimalist 4K 3D render exploring pristine studio lighting and material physics.",
    aspectRatio: "9/16",
    resolution: "4K UHD",
  },
  {
    id: "cold-coffee-box",
    src: "/videos/projects/cold-coffee-box.mp4",
    title: "Cold Coffee — Packaging Reveal",
    category: "Packaging 3D",
    subtitle: "Photorealistic product box transformation and material breakdown.",
    aspectRatio: "9/16",
    resolution: "1080p",
  },
  {
    id: "strawberry-box",
    src: "/videos/projects/strawberry-box.mp4",
    title: "Strawberry — Box Animation",
    category: "Packaging 3D",
    subtitle: "Sleek package render highlighting typographic hierarchy and metallic foil finishes.",
    aspectRatio: "9/16",
    resolution: "1080p",
  },
  {
    id: "variety-pack",
    src: "/videos/projects/variety-pack.mp4",
    title: "Variety Pack — Multi-Flavors Launch",
    category: "Product Reel",
    subtitle: "Cohesive multi-SKU product lineup animation with energetic audio sync.",
    aspectRatio: "9/16",
    resolution: "1080p",
  },
  {
    id: "intro-shape-shift",
    src: "/videos/projects/intro-shape-shift.mp4",
    title: "Shape Shift — Kinetic Intro",
    category: "Motion Graphics",
    subtitle: "Abstract geometrical shape transformation and bold typographic title reveal.",
    aspectRatio: "9/16",
    resolution: "1080p 60fps",
  },
  {
    id: "website-edit",
    src: "/videos/projects/website-edit.mp4",
    title: "Digital Experience — UI Motion Edit",
    category: "UI Motion",
    subtitle: "Fast-paced digital product demo and high-energy web interaction showreel.",
    aspectRatio: "9/16",
    resolution: "1080p",
  },
];
