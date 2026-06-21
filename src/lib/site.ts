// Central place to personalize the site. Edit these values to make it yours.
export const site = {
  name: "Mário Reis",
  shortName: "Mário Reis",
  edition: "Studio Edition 2026",
  roles: "Creative Director · Architectural Designer · 3D Artist · Brand Designer",
  positioning:
    "Creating impactful visual experiences through architecture, design, visualization, and AI-powered creativity.",
  location: "Madeira, Portugal",
  availability: "Available worldwide · Remote",
  email: "hello@marioreis.studio",
  phone: "+351 900 000 000",
  whatsapp: "https://wa.me/351900000000",
  social: {
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/in/",
    behance: "https://behance.net/",
  },
} as const;

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Hire Me", to: "/hire" },
  { label: "Contact", to: "/contact" },
] as const;
