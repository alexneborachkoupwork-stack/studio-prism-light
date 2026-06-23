import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Search, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { projects as staticProjects, portfolioFilters } from "@/lib/content";
import { getProjects, toDisplayProject, type DisplayProject } from "@/lib/sanity";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const fetchProjects = createServerFn({ method: "GET" }).handler(async () => {
  const raw = await getProjects();
  return raw.length > 0 ? raw.map(toDisplayProject) : null;
});

export const Route = createFileRoute("/portfolio/")({
  loader: async () => {
    try {
      const sanityProjects = await fetchProjects();
      return { sanityProjects };
    } catch {
      return { sanityProjects: null };
    }
  },
  head: () => ({
    meta: [
      { title: "Portfolio — Architectural Visualization, 3D Rendering & Design · Alex Nebo" },
      {
        name: "description",
        content:
          "Selected works in architectural visualization, 3D rendering, interior & exterior design, BIM documentation, 3D walkthrough video, brand identity, and AI art — by Alex Nebo, Madeira, Portugal.",
      },
      { property: "og:title", content: "Portfolio — Architectural Visualization & 3D Rendering · Alex Nebo" },
      { property: "og:description", content: "Selected architectural visualization and design works by Alex Nebo — photorealistic rendering, interior & exterior design, BIM, and AI creative projects." },
    ],
    links: [{ rel: "canonical", href: `${site.url}/portfolio` }],
  }),
  component: Portfolio,
});

function Portfolio() {
  const { sanityProjects } = Route.useLoaderData();
  const allProjects: DisplayProject[] = sanityProjects ?? (staticProjects as unknown as DisplayProject[]);

  const years = useMemo(
    () => Array.from(new Set(allProjects.map((p) => p.year))).sort((a, b) => b - a),
    [allProjects]
  );

  const [filter, setFilter] = useState<string>("All");
  const [year, setYear] = useState<number | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((p) => {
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
  }, [allProjects, filter, year, query]);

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
                      alt={`${project.title} — ${project.category} by Alex Nebo`}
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
