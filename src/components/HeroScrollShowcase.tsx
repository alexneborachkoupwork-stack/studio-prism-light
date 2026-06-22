import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/content";
import type { Project } from "@/lib/content";

// ─── Slide definitions ────────────────────────────────────────────────────────
interface ShowcaseSlide {
  discipline: string;
  navLabel: string;
  project: Project;
}

const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

const SLIDE_DEFS: { discipline: string; navLabel: string; slug: string }[] = [
  { discipline: "Architectural Design",  navLabel: "Architecture", slug: "villa-monolith"      },
  { discipline: "Interior Design",       navLabel: "Interior",     slug: "nadir-interior"      },
  { discipline: "Exterior Design",       navLabel: "Exterior",     slug: "horizon-dusk"        },
  { discipline: "BIM / CAD Engineering", navLabel: "BIM",          slug: "structural-index"    },
  { discipline: "3D Modeling",           navLabel: "3D Model",     slug: "technical-artifacts" },
  { discipline: "3D Rendering",          navLabel: "Rendering",    slug: "lunar-pavilion"      },
  { discipline: "Photo Work",            navLabel: "Photo",        slug: "shadow-study"        },
  { discipline: "Brand Design",          navLabel: "Brand",        slug: "aethel-identity"     },
  { discipline: "Graphic Design",        navLabel: "Graphic",      slug: "forma-type"          },
  { discipline: "AI Image Generation",   navLabel: "AI Image",     slug: "latent-spaces"       },
  { discipline: "AI Video Editing",      navLabel: "AI Video",     slug: "synthetic-landscapes"},
];

const slides: ShowcaseSlide[] = SLIDE_DEFS.flatMap(({ slug, ...rest }) => {
  const project = bySlug[slug];
  return project ? [{ ...rest, project }] : [];
});

// ─── Component ────────────────────────────────────────────────────────────────
export function HeroScrollShowcase() {
  const wrapperRef  = useRef<HTMLDivElement>(null);
  const activeRef   = useRef(0);
  const videoRefs   = useRef<(HTMLVideoElement | null)[]>(slides.map(() => null));
  const [activeIndex, setActiveIndex]     = useState(0);
  const [localProgress, setLocalProgress] = useState(0); // 0–1 within the active slide

  // ── Scroll → state ──────────────────────────────────────────────────────────
  const compute = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const { top, height } = wrapper.getBoundingClientRect();
    const scrolled   = -top;
    const scrollable = height - window.innerHeight;
    if (scrolled <= 0 || scrollable <= 0) {
      if (activeRef.current !== 0) { activeRef.current = 0; setActiveIndex(0); }
      setLocalProgress(0);
      return;
    }
    const ratio = Math.min(scrolled / scrollable, 1);
    const raw   = ratio * slides.length;
    const idx   = Math.min(Math.floor(raw), slides.length - 1);
    const local = raw - Math.floor(raw);
    if (idx !== activeRef.current) { activeRef.current = idx; setActiveIndex(idx); }
    setLocalProgress(local);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", compute, { passive: true });
    compute();
    return () => window.removeEventListener("scroll", compute);
  }, [compute]);

  // ── Play/pause video slides ─────────────────────────────────────────────────
  useEffect(() => {
    videoRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === activeIndex) { el.play().catch(() => {}); }
      else { el.pause(); el.currentTime = 0; }
    });
  }, [activeIndex]);

  // ── Scroll to a specific slide ───────────────────────────────────────────────
  const scrollToSlide = useCallback((idx: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const clamped    = Math.max(0, Math.min(slides.length - 1, idx));
    const scrollable = wrapper.offsetHeight - window.innerHeight;
    const target     = wrapper.offsetTop + scrollable * (clamped / slides.length) + 8;
    window.scrollTo({ top: target, behavior: "smooth" });
  }, []);

  // ── Keyboard navigation (only while hero is pinned) ─────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const { top, bottom } = wrapper.getBoundingClientRect();
      if (top > 0 || bottom < window.innerHeight) return;
      if (e.key === "ArrowDown")  { e.preventDefault(); scrollToSlide(activeRef.current + 1); }
      if (e.key === "ArrowUp")    { e.preventDefault(); scrollToSlide(activeRef.current - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [scrollToSlide]);

  // Wrapper = slides.length + 1 pages tall so each slide gets ~100vh of scroll range
  const wrapperHeight = `${(slides.length + 1) * 100}vh`;

  return (
    <div ref={wrapperRef} style={{ height: wrapperHeight }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden bg-black">

        {/* ── Images ─────────────────────────────────────────────────────────── */}
        <div className="absolute inset-0">
          {slides.map((slide, i) => {
            const isActive = i === activeIndex;
            const scale    = isActive ? 1 + localProgress * 0.07 : 1.0;
            const hasVideo = !!slide.project.video;
            return (
              <div
                key={slide.project.slug}
                className="absolute inset-0"
                style={{
                  opacity:    isActive ? 1 : 0,
                  transition: "opacity 900ms ease-in-out",
                  willChange: "opacity",
                }}
              >
                {hasVideo ? (
                  <video
                    ref={(el) => { videoRefs.current[i] = el; }}
                    src={slide.project.video}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={slide.project.image}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{
                      transform:  `scale(${scale})`,
                      transition: isActive ? "transform 0.12s linear" : "none",
                      willChange: "transform",
                    }}
                  />
                )}
              </div>
            );
          })}

          {/* Gradient overlay — heavier on the left for legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/55 to-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25" />
        </div>

        {/* ── Text panels ────────────────────────────────────────────────────── */}
        <div className="absolute inset-0 z-10">
          {slides.map((slide, i) => {
            const isActive = i === activeIndex;
            return (
              <div
                key={slide.discipline}
                aria-hidden={!isActive}
                className="absolute inset-y-0 left-0 flex w-full flex-col justify-center px-6 py-20 md:w-[48%] md:px-12 lg:px-16 xl:px-20"
                style={{
                  opacity:      isActive ? 1 : 0,
                  transform:    `translateY(${isActive ? 0 : 28}px)`,
                  transition:   "opacity 650ms ease-in-out, transform 650ms ease-in-out",
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                {/* Index */}
                <span className="font-mono text-[9px] uppercase tracking-[0.45em] text-white/35">
                  {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                </span>

                {/* Discipline headline */}
                <h2 className="mt-4 text-[clamp(2.4rem,6.5vw,5.5rem)] font-bold uppercase leading-[0.88] tracking-tighter text-white">
                  {slide.discipline}
                </h2>

                {/* Short excerpt */}
                <p className="mt-5 max-w-[34ch] text-sm font-light leading-relaxed text-white/60">
                  {slide.project.description.slice(0, 140).replace(/\.$/, "")}…
                </p>

                {/* Tags */}
                {slide.project.tags && slide.project.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                    {slide.project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* CTAs */}
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: slide.project.slug }}
                    className="inline-flex items-center gap-2 bg-white px-7 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-black transition-colors hover:bg-white/85"
                  >
                    View Project
                    <ArrowUpRight className="size-3.5 shrink-0" />
                  </Link>
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75 transition-colors hover:border-white/50 hover:text-white"
                  >
                    All Work
                  </Link>
                </div>

                {/* Software tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {slide.project.software.slice(0, 3).map((sw) => (
                    <span
                      key={sw}
                      className="border border-white/12 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.2em] text-white/25"
                    >
                      {sw}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Vertical progress nav ───────────────────────────────────────────── */}
        <nav
          aria-label="Discipline showcase navigation"
          className="absolute inset-y-0 right-4 z-20 flex flex-col items-end justify-center md:right-8"
        >
          {/* Thin track line */}
          <div className="pointer-events-none absolute inset-y-[15%] right-[7px] w-px bg-white/10" />
          {/* Fill line — tracks overall progress */}
          <div
            className="pointer-events-none absolute right-[7px] top-[15%] w-px bg-white/35 transition-none"
            style={{
              height: `${((activeIndex + localProgress) / slides.length) * 70}%`,
            }}
          />

          {slides.map((slide, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={slide.navLabel}
                type="button"
                onClick={() => scrollToSlide(i)}
                aria-label={`Go to ${slide.discipline}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-2.5 py-[5px]"
              >
                {/* Label — desktop only, slides in on active / hover */}
                <span
                  className={cn(
                    "hidden font-mono text-[8px] uppercase tracking-[0.2em] transition-all duration-300 md:block",
                    isActive
                      ? "translate-x-0 text-white opacity-80"
                      : "translate-x-2 text-white opacity-0 group-hover:translate-x-0 group-hover:opacity-40",
                  )}
                >
                  {slide.navLabel}
                </span>

                {/* Dot */}
                <div
                  className={cn(
                    "shrink-0 rounded-full transition-all duration-300",
                    isActive
                      ? "h-2 w-2 bg-white shadow-[0_0_6px_rgba(255,255,255,0.6)]"
                      : "h-1.5 w-1.5 bg-white/25 group-hover:bg-white/55",
                  )}
                />
              </button>
            );
          })}
        </nav>

        {/* ── Scroll hint (slide 0 only) ──────────────────────────────────────── */}
        <div
          aria-hidden
          className="absolute bottom-8 left-6 z-20 flex flex-col gap-2 transition-opacity duration-500 md:left-12 lg:left-16"
          style={{ opacity: activeIndex === 0 && localProgress < 0.3 ? 1 : 0 }}
        >
          <div className="h-10 w-px bg-gradient-to-b from-white/40 to-transparent" />
          <span className="font-mono text-[8px] uppercase tracking-[0.35em] text-white/35">Scroll</span>
        </div>

      </div>
    </div>
  );
}
