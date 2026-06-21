import villa from "@/assets/project-villa.jpg";
import chrome from "@/assets/project-chrome.jpg";
import interior from "@/assets/project-interior.jpg";
import technical from "@/assets/project-technical.jpg";
import exterior from "@/assets/project-exterior.jpg";
import aiart from "@/assets/project-aiart.jpg";
import brand from "@/assets/project-brand.jpg";
import bim from "@/assets/project-bim.jpg";
import photo from "@/assets/project-photo.jpg";

export type Category =
  | "Architecture"
  | "Interior"
  | "Exterior"
  | "BIM/CAD"
  | "3D Modeling"
  | "Rendering"
  | "Photography"
  | "Brand"
  | "Graphic"
  | "AI Art";

export interface Project {
  slug: string;
  title: string;
  category: Category;
  meta: string;
  year: number;
  client: string;
  software: string[];
  image: string;
  // Layout footprint within the masonry grid (cols out of 12 + aspect ratio)
  span: "lg" | "md" | "sm" | "wide" | "tall";
  aspect: string;
}

export const projects: Project[] = [
  {
    slug: "villa-monolith",
    title: "Villa Monolith",
    category: "Architecture",
    meta: "Architecture / Visualization",
    year: 2025,
    client: "Private Residence",
    software: ["Revit", "Rhino", "V-Ray"],
    image: villa,
    span: "wide",
    aspect: "aspect-[16/10]",
  },
  {
    slug: "chrome-flux",
    title: "Chrome Flux",
    category: "Brand",
    meta: "Brand Identity / AI Creative",
    year: 2025,
    client: "Flux Studio",
    software: ["Blender", "Midjourney", "Photoshop"],
    image: chrome,
    span: "sm",
    aspect: "aspect-square",
  },
  {
    slug: "nadir-interior",
    title: "Nadir Interior",
    category: "Interior",
    meta: "Interior Design / BIM",
    year: 2024,
    client: "Atelier Norte",
    software: ["ArchiCAD", "Corona", "Photoshop"],
    image: interior,
    span: "tall",
    aspect: "aspect-[4/5]",
  },
  {
    slug: "technical-artifacts",
    title: "Technical Artifacts",
    category: "3D Modeling",
    meta: "3D Modeling / CAD Drafting",
    year: 2024,
    client: "Mecano Labs",
    software: ["3ds Max", "AutoCAD", "V-Ray"],
    image: technical,
    span: "md",
    aspect: "aspect-[16/9]",
  },
  {
    slug: "horizon-dusk",
    title: "Horizon Dusk",
    category: "Exterior",
    meta: "Exterior Design / Rendering",
    year: 2025,
    client: "Costa Developments",
    software: ["Rhino", "Corona", "Photoshop"],
    image: exterior,
    span: "wide",
    aspect: "aspect-[16/10]",
  },
  {
    slug: "latent-spaces",
    title: "Latent Spaces",
    category: "AI Art",
    meta: "AI Image Generation / Video",
    year: 2025,
    client: "Self-Initiated",
    software: ["Midjourney", "Stable Diffusion", "Runway"],
    image: aiart,
    span: "tall",
    aspect: "aspect-[4/5]",
  },
  {
    slug: "aethel-identity",
    title: "Aethel Identity",
    category: "Brand",
    meta: "Brand Identity / Graphic Design",
    year: 2024,
    client: "Aethel",
    software: ["Illustrator", "InDesign", "Figma"],
    image: brand,
    span: "sm",
    aspect: "aspect-square",
  },
  {
    slug: "structural-index",
    title: "Structural Index",
    category: "BIM/CAD",
    meta: "BIM Engineering / Documentation",
    year: 2024,
    client: "Ilha Construções",
    software: ["Revit", "AutoCAD", "Navisworks"],
    image: bim,
    span: "md",
    aspect: "aspect-[16/9]",
  },
  {
    slug: "shadow-study",
    title: "Shadow Study",
    category: "Photography",
    meta: "Photo Work / Retouching",
    year: 2023,
    client: "Editorial",
    software: ["Photoshop", "Lightroom"],
    image: photo,
    span: "tall",
    aspect: "aspect-[4/5]",
  },
];

export const portfolioFilters = [
  "All",
  "Architecture",
  "Interior",
  "Exterior",
  "BIM/CAD",
  "3D Modeling",
  "Rendering",
  "Photography",
  "Brand",
  "Graphic",
  "AI Art",
] as const;

export interface Service {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export const services: Service[] = [
  {
    index: "01",
    title: "Architectural Design",
    description:
      "Concept development, spatial planning, and visualization for residential and commercial projects.",
    items: ["Concepts", "Planning", "Visualization"],
  },
  {
    index: "02",
    title: "Interior & Exterior",
    description:
      "Holistic design of residential and commercial spaces, from material studies to lighting.",
    items: ["Residential", "Commercial", "Material studies"],
  },
  {
    index: "03",
    title: "BIM / CAD Engineering",
    description:
      "Precise technical documentation, drafting, and coordination across complex building systems.",
    items: ["Technical drawings", "Documentation", "Coordination"],
  },
  {
    index: "04",
    title: "3D Modeling",
    description:
      "Product, architectural, and conceptual modeling built with structural precision.",
    items: ["Product", "Architectural", "Conceptual"],
  },
  {
    index: "05",
    title: "3D Rendering",
    description:
      "Photorealistic visualization with cinematic lighting, atmosphere, and material accuracy.",
    items: ["Photoreal", "Cinematic", "Atmosphere"],
  },
  {
    index: "06",
    title: "Photo Work",
    description:
      "Retouching, manipulation, and enhancement for editorial and architectural imagery.",
    items: ["Retouching", "Manipulation", "Enhancement"],
  },
  {
    index: "07",
    title: "Brand Design",
    description:
      "Comprehensive visual systems and identities for studios, products, and developments.",
    items: ["Identity", "Visual systems", "Guidelines"],
  },
  {
    index: "08",
    title: "Graphic Design",
    description:
      "Print and digital assets crafted with editorial discipline and typographic rigor.",
    items: ["Print", "Digital", "Layout"],
  },
  {
    index: "09",
    title: "AI Creative Services",
    description:
      "Custom AI workflows for image generation, video production, and creative automation.",
    items: ["AI image", "AI video", "Automation"],
  },
];

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  { index: "01", title: "Discovery", description: "In-depth analysis of site, context, and vision parameters." },
  { index: "02", title: "Concept Development", description: "Translating abstract ideas into spatial geometries." },
  { index: "03", title: "Design & Modeling", description: "Precise modeling and architectural documentation." },
  { index: "04", title: "Visualization", description: "High-fidelity rendering and atmosphere control." },
  { index: "05", title: "Refinement", description: "Iterative detail polishing and client feedback." },
  { index: "06", title: "Delivery", description: "Final assets, technical packages, and project closure." },
];

export interface Testimonial {
  name: string;
  company: string;
  position: string;
  review: string;
  project: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Helena Costa",
    company: "Costa Developments",
    position: "Development Director",
    review:
      "The renderings sold the project before a single stone was laid. Precise, atmospheric, and delivered ahead of schedule.",
    project: "Horizon Dusk",
  },
  {
    name: "Tomás Vieira",
    company: "Atelier Norte",
    position: "Principal Architect",
    review:
      "A rare blend of technical BIM rigor and genuine artistry. The interior visualizations elevated our entire pitch.",
    project: "Nadir Interior",
  },
  {
    name: "Sofia Marques",
    company: "Flux Studio",
    position: "Brand Lead",
    review:
      "The AI-driven concepts gave us a visual language no one else had. Bold, considered, and unmistakably ours.",
    project: "Chrome Flux",
  },
];

export const skills = [
  "Architectural Design",
  "3D Visualization",
  "BIM Coordination",
  "Brand Identity",
  "Creative Direction",
  "AI Workflows",
  "Photo Retouching",
  "Motion & Video",
];

export const software = [
  "Revit",
  "AutoCAD",
  "ArchiCAD",
  "Rhino",
  "Blender",
  "3ds Max",
  "V-Ray",
  "Corona",
  "Photoshop",
  "Illustrator",
  "InDesign",
  "Figma",
  "Midjourney",
  "Runway",
  "Stable Diffusion",
];

export interface ExperienceItem {
  year: string;
  role: string;
  place: string;
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    year: "2021 — Now",
    role: "Independent Creative Director",
    place: "Madeira, Portugal",
    description: "Leading architectural visualization, branding, and AI creative projects for clients worldwide.",
  },
  {
    year: "2018 — 2021",
    role: "Senior Visualization Artist",
    place: "Lisbon, Portugal",
    description: "Produced photoreal renders and BIM documentation for large residential and commercial developments.",
  },
  {
    year: "2015 — 2018",
    role: "Architectural Designer",
    place: "Porto, Portugal",
    description: "Developed concepts, technical drawings, and 3D models across mixed-use projects.",
  },
];

export const certifications = [
  "Autodesk Revit Professional",
  "Chaos V-Ray Certified",
  "WCAG Accessibility Practitioner",
];
