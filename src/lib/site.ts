// Central place to personalize the site. Edit these values to make it yours.
export const site = {
  name: "Oleksandr Neborachko",
  shortName: "Alex Nebo",
  edition: "Studio Edition 2026",
  roles: "Creative Director · Architectural Designer · 3D Artist · Brand Designer",
  positioning:
    "Creating impactful visual experiences through architecture, design, visualization, and AI-powered creativity.",
  location: "Madeira, Portugal",
  availability: "Available worldwide · Remote",
  url: "https://studio.maillab.live",
  email: "stormofelysium@gmail.com",
  phone: "+351 900 000 000",       // update with real phone
  whatsapp: "https://wa.me/380631725019", // update with real WhatsApp number
  social: {
    instagram: "https://instagram.com/", // add username
    linkedin: "https://linkedin.com/in/alex-neborachko-3b6a89388", // add profile slug
    behance: "https://behance.net/",      // add username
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
