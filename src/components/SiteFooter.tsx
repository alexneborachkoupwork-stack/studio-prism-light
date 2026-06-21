import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";

const footerNav = [
  { label: "Home", to: "/" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Hire Me", to: "/hire" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline px-6 py-16 md:px-12">
      <div className="flex flex-col gap-12 md:flex-row md:justify-between">
        <div className="flex max-w-xs flex-col gap-4">
          <Link to="/" className="text-xl font-bold uppercase leading-none tracking-tighter">
            {site.shortName}
          </Link>
          <p className="text-sm text-muted-foreground">
            Designing the intersection of physical architecture and digital aesthetics
            from {site.location}.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="font-mono text-[10px] uppercase tracking-[0.2em] underline underline-offset-4 transition-opacity hover:opacity-60"
          >
            {site.email}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-10 font-mono text-[10px] uppercase tracking-[0.2em] sm:grid-cols-3">
          <div className="flex flex-col gap-3">
            <span className="opacity-40">Navigation</span>
            {footerNav.map((item) => (
              <Link key={item.to} to={item.to} className="transition-opacity hover:opacity-60">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className="opacity-40">Connect</span>
            <a href={site.social.instagram} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-60">Instagram</a>
            <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-60">LinkedIn</a>
            <a href={site.social.behance} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-60">Behance</a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-60">WhatsApp</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="opacity-40">Studio</span>
            <span className="normal-case">{site.location}</span>
            <span className="normal-case">{site.availability}</span>
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-2 border-t border-hairline pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:flex-row sm:justify-between">
        <span>&copy; {new Date().getFullYear()} {site.name}</span>
        <span>Madeira · Portugal</span>
      </div>
    </footer>
  );
}
