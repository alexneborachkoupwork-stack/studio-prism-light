import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { projects, portfolioFilters } from "@/lib/content";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Alex Nebo" },
      {
        name: "description",
        content:
          "Selected works across architecture, interior, 3D rendering, BIM, branding, photography, and AI art.",
      },
      { property: "og:title", content: "Portfolio — Alex Nebo" },
      { property: "og:description", content: "A cross-disciplinary archive of selected projects." },
    ],
    links: [{ rel: "canonical", href: `${site.url}/portfolio` }],
  }),
  component: Portfolio,
});

const years = Array.from(new Set(projects.map((p) => p.year))).sort((a, b) => b - a);

function Portfolio() {
  const [filter, setFilter] = useState<string>("All");
  const [year, setYear] = useState<number | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory =
        filter === "All" ||
        p.category === filter ||
        (filter === "Graphic" && p.meta.toLowerCase().includes("graphic"));
      const matchesYear = year === "All" || p.year === year;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.meta.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.software.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesYear && matchesQuery;
    });
  }, [filter, year, query]);

  return (
    <>
      <PageHeader
        index="Portfolio"
        title="Selected Works"
        intro="A cross-disciplinary archive — architecture, visualization, branding, and AI-driven experiments. Filter and search the collection below."
      />

      {/* Controls */}
      <div className="sticky top-[72px] z-30 border-y border-border bg-background/90 px-6 py-4 backdrop-blur-md md:px-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {portfolioFilters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors",
                  filter === f
                    ? "border-foreground bg-foreground text-background"
                    : "border-border hover:border-foreground",
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <select
              value={year}
              onChange={(e) => setYear(e.target.value === "All" ? "All" : Number(e.target.value))}
              className="border border-border bg-background px-3 py-2 font-mono text-[10px] uppercase tracking-[0.15em] outline-none focus:border-foreground"
              aria-label="Filter by year"
            >
              <option value="All">All Years</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <div className="flex items-center gap-2 border border-border px-3 py-2">
              <Search className="size-3.5 opacity-50" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                className="w-28 bg-transparent font-mono text-[10px] uppercase tracking-[0.15em] outline-none placeholder:opacity-40 sm:w-40"
                aria-label="Search projects"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Masonry Grid */}
      <section className="px-6 py-16 md:px-12 md:py-24">
        {filtered.length === 0 ? (
          <p className="py-24 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            No projects match your filters.
          </p>
        ) : (
          <div className="columns-1 gap-10 sm:columns-2 lg:columns-3">
            {filtered.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 3) * 80} className="mb-10 break-inside-avoid">
                <Link to="/portfolio/$slug" params={{ slug: project.slug }} className="group block">
                  <div className="overflow-hidden bg-secondary">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className={cn("w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105", project.aspect)}
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-bold uppercase tracking-tight">{project.title}</h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] opacity-40">
                        {project.meta}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] opacity-40">{project.year}</span>
                      <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.software.map((s) => (
                      <span
                        key={s}
                        className="border border-border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] opacity-60"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
