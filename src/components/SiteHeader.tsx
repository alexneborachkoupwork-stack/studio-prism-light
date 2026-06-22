import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { site, navLinks } from "@/lib/site";
import { useTheme } from "@/hooks/use-theme";

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Transparent over the hero on home (top, not scrolled); solid otherwise.
  const overlay = isHome && !scrolled;

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-colors duration-500",
        overlay
          ? "border-b border-transparent text-background mix-blend-difference"
          : "border-b border-hairline bg-background/85 text-foreground backdrop-blur-md",
      )}
    >
      <div className="flex items-end justify-between px-6 py-6 md:px-12">
        <Link to="/" className="flex flex-col leading-none">
          <span className="text-xl font-bold uppercase tracking-tighter md:text-2xl">
            {site.shortName}
          </span>
          <span className="font-mono-label mt-1 opacity-70">{site.edition}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-mono text-[10px] uppercase tracking-[0.2em] transition-opacity hover:opacity-50"
              activeProps={{ className: "underline underline-offset-4 opacity-100" }}
              activeOptions={{ exact: link.to === "/" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="hidden p-1 opacity-60 transition-opacity hover:opacity-100 md:block"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-hairline bg-background text-foreground md:hidden">
          <div className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="border-b border-hairline py-4 font-mono text-xs uppercase tracking-[0.2em] last:border-0"
                activeProps={{ className: "opacity-50" }}
                activeOptions={{ exact: link.to === "/" }}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={toggle}
              className="flex items-center gap-3 border-t border-hairline py-4 font-mono text-xs uppercase tracking-[0.2em] opacity-60"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
