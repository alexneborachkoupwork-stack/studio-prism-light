import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Layers,
  Ruler,
  Box,
  Aperture,
  Camera,
  Palette,
  PenTool,
  Sparkles,
} from "lucide-react";

import villa from "@/assets/project-villa.jpg";
import chrome from "@/assets/project-chrome.jpg";
import interior from "@/assets/project-interior.png";
import technical from "@/assets/project-technical.png";
import exterior from "@/assets/project-exterior.png";
import aiart from "@/assets/project-aiart.jpg";
import brand from "@/assets/project-brand.jpg";
import bim from "@/assets/project-bim.jpg";
import photo from "@/assets/project-photo.jpg";
import hero from "@/assets/hero.png";
import rendering from "@/assets/project-rendering.jpg";
import aivideoposter from "@/assets/project-aivideo-poster.jpg";
import aivideo from "@/assets/project-aivideo.mp4";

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
  | "AI Art"
  | "AI Video";

export interface Project {
  slug: string;
  title: string;
  category: Category;
  meta: string;
  year: number;
  client: string;
  software: string[];
  image: string;
  video?: string; // path to an MP4 in /public — shown in hero instead of image when set
  description: string;
  gallery?: string[];
  tags?: string[];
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
    description:
      "A private coastal residence conceived as a single monolithic volume, suspended above the landscape. The design prioritizes thermal mass, controlled daylighting, and a dialogue between raw concrete and the Atlantic horizon. Visualization was produced in V-Ray with full atmospheric simulation.",
    tags: ["Residential", "Concrete", "Coastal", "Monolithic"],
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
    description:
      "A complete visual identity for a forward-thinking creative studio. The system is built around chromatic refraction — a living logo that shifts under different lighting conditions. AI workflows were used to prototype the conceptual direction before final execution in Blender.",
    tags: ["Identity", "Motion", "AI-assisted", "Premium"],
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
    description:
      "A multi-room residential interior in northern Portugal, designed around layered natural materials — travertine, oiled oak, and raw linen. BIM documentation enabled seamless handover to the contracting team. Corona rendered the final visualization suite used in the client pitch.",
    tags: ["Residential", "Natural Materials", "BIM", "Warm"],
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
    description:
      "Precision 3D modeling for a series of industrial components — each model built to exact engineering tolerances with full parametric control. Delivery included a CAD package and photorealistic renders for the product catalog and pitch materials.",
    tags: ["Industrial", "Precision", "Product", "CAD"],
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
    description:
      "A luxury residential development on the Algarve coastline. The exterior concept responds to prevailing winds, solar orientation, and Mediterranean landscaping traditions. The full render suite — golden hour, overcast, and night — was used across the sales campaign.",
    tags: ["Residential", "Coastal", "Mediterranean", "Render Suite"],
    span: "wide",
    aspect: "aspect-[16/10]",
  },
  {
    slug: "latent-spaces",
    title: "Latent Spaces",
    category: "AI Art",
    meta: "AI Image Generation / Art Direction",
    year: 2025,
    client: "Self-Initiated",
    software: ["Midjourney", "Stable Diffusion", "Runway"],
    image: aiart,
    description:
      "A self-initiated exploration of architectural space through AI image generation. Each image begins as a structural diagram, then passes through a custom Stable Diffusion workflow trained on brutalist and sculptural references. The resulting series blurs the boundary between design intention and generative discovery.",
    tags: ["Experimental", "Brutalism", "Generative", "Series"],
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
    description:
      "A full brand identity system for a premium skincare range. The visual language references minimalist Nordic design — restrained typographic hierarchy, earthy pigments, and packaging designed for zero-waste production. The guidelines document spans 80 pages covering every application context.",
    tags: ["Skincare", "Premium", "Nordic", "Packaging"],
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
    description:
      "Complete BIM documentation package for a mixed-use development in Funchal. The model coordinated architectural, structural, and MEP systems across 14 floors, with clash detection run in Navisworks before each construction phase. Final deliverables included IFC exports and a full technical drawing set.",
    tags: ["Mixed-Use", "BIM", "Coordination", "Madeira"],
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
    description:
      "An editorial photography series exploring architectural shadow as a primary compositional element. Shot across five locations in Madeira and Lisbon, the series was retouched in Photoshop to heighten contrast ratios and isolate the geometry of cast light against rendered surfaces.",
    tags: ["Editorial", "Architecture", "Shadow", "Black & White"],
    span: "tall",
    aspect: "aspect-[4/5]",
  },
  {
    slug: "lunar-pavilion",
    title: "Lunar Pavilion",
    category: "Rendering",
    meta: "3D Rendering / Atmospheric Visualization",
    year: 2025,
    client: "Open Competition",
    software: ["Rhino", "V-Ray", "Photoshop"],
    image: rendering,
    description:
      "A competition rendering commission for a temporary pavilion in Lisbon's Parque das Nações. The brief required a nocturnal atmosphere with dramatic artificial lighting. V-Ray's light cache was tuned to simulate the glow of OLED panels against the Tagus riverscape. Post-production in Photoshop added atmospheric haze and reflections.",
    tags: ["Competition", "Nocturnal", "Temporary", "Lighting"],
    span: "wide",
    aspect: "aspect-[16/10]",
  },
  {
    slug: "forma-type",
    title: "Forma Type",
    category: "Graphic",
    meta: "Graphic Design / Editorial",
    year: 2024,
    client: "Forma Magazine",
    software: ["InDesign", "Illustrator", "Figma"],
    image: hero,
    description:
      "Art direction and graphic design for a biannual architecture and design magazine. The layout system was built around a modular 12-column grid with generous margins and a strict typographic hierarchy. Each issue uses a single accent color — this edition: raw sienna. Delivered as press-ready PDF and digital edition.",
    tags: ["Editorial", "Typography", "Magazine", "Grid"],
    span: "md",
    aspect: "aspect-[16/9]",
  },
  {
    slug: "synthetic-landscapes",
    title: "Synthetic Landscapes",
    category: "AI Video",
    meta: "AI Video Production / Creative Direction",
    year: 2025,
    client: "Self-Initiated",
    software: ["Runway", "Midjourney", "Photoshop"],
    image: aivideoposter,
    video: aivideo,
    description:
      "A 3-minute AI video piece exploring the boundary between architectural rendering and landscape painting. Each frame began as a high-resolution Midjourney composition, then animated through Runway's motion control tools. The soundtrack was composed to match the pacing of structural reveals. Premiered at a Lisbon digital arts screening.",
    tags: ["Video", "AI", "Experimental", "Motion"],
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
  "AI Video",
] as const;

export interface Service {
  index: string;
  title: string;
  description: string;
  items: string[];
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    index: "01",
    title: "Architectural Design",
    description:
      "Concept development, spatial planning, and visualization for residential and commercial projects.",
    items: ["Concepts", "Planning", "Visualization"],
    icon: Building2,
  },
  {
    index: "02",
    title: "Interior & Exterior",
    description:
      "Holistic design of residential and commercial spaces, from material studies to lighting.",
    items: ["Residential", "Commercial", "Material studies"],
    icon: Layers,
  },
  {
    index: "03",
    title: "BIM / CAD Engineering",
    description:
      "Precise technical documentation, drafting, and coordination across complex building systems.",
    items: ["Technical drawings", "Documentation", "Coordination"],
    icon: Ruler,
  },
  {
    index: "04",
    title: "3D Modeling",
    description:
      "Product, architectural, and conceptual modeling built with structural precision.",
    items: ["Product", "Architectural", "Conceptual"],
    icon: Box,
  },
  {
    index: "05",
    title: "3D Rendering",
    description:
      "Photorealistic visualization with cinematic lighting, atmosphere, and material accuracy.",
    items: ["Photoreal", "Cinematic", "Atmosphere"],
    icon: Aperture,
  },
  {
    index: "06",
    title: "Photo Work",
    description:
      "Retouching, manipulation, and enhancement for editorial and architectural imagery.",
    items: ["Retouching", "Manipulation", "Enhancement"],
    icon: Camera,
  },
  {
    index: "07",
    title: "Brand Design",
    description:
      "Comprehensive visual systems and identities for studios, products, and developments.",
    items: ["Identity", "Visual systems", "Guidelines"],
    icon: Palette,
  },
  {
    index: "08",
    title: "Graphic Design",
    description:
      "Print and digital assets crafted with editorial discipline and typographic rigor.",
    items: ["Print", "Digital", "Layout"],
    icon: PenTool,
  },
  {
    index: "09",
    title: "AI Creative Services",
    description:
      "Custom AI workflows for image generation, video production, and creative automation.",
    items: ["AI image", "AI video", "Automation"],
    icon: Sparkles,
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
  photo?: string;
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
