import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/lib/content";
import { site } from "@/lib/site";

export const Route = createFileRoute("/portfolio/$slug")({
  head: ({ params }) => {
    const idx = projects.findIndex((p) => p.slug === params.slug);
    if (idx === -1) return { meta: [{ title: "Project Not Found" }] };
    const project = projects[idx];
    return {
      meta: [
        { title: `${project.title} — Alex Nebo` },
        { name: "description", content: project.description.slice(0, 155) },
        { property: "og:title", content: `${project.title} — Alex Nebo` },
        { property: "og:description", content: project.description.slice(0, 155) },
        { property: "og:image", content: `${site.url}${project.image}` },
        { name: "twitter:image", content: `${site.url}${project.image}` },
      ],
      links: [{ rel: "canonical", href: `${site.url}/portfolio/${params.slug}` }],
    };
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { slug } = Route.useParams();
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) throw notFound();

  const project = projects[index];
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden sm:h-[70vh]">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">
              {project.meta}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-3 text-4xl font-bold uppercase leading-[0.9] tracking-tighter text-white sm:text-6xl md:text-7xl">
              {project.title}
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Metadata + Description */}
      <section className="grid grid-cols-1 gap-12 px-6 py-16 md:grid-cols-12 md:px-12 md:py-24">
        {/* Sidebar metadata */}
        <Reveal className="flex flex-col gap-8 md:col-span-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">Client</span>
            <p className="mt-2 text-sm font-bold uppercase tracking-tight">{project.client}</p>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">Year</span>
            <p className="mt-2 text-sm font-bold uppercase tracking-tight">{project.year}</p>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">Category</span>
            <p className="mt-2 text-sm font-bold uppercase tracking-tight">{project.category}</p>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">Software</span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.software.map((s) => (
                <span
                  key={s}
                  className="border border-border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          {project.tags && project.tags.length > 0 && (
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">Tags</span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-secondary px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] opacity-70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Reveal>

        {/* Description */}
        <Reveal className="md:col-span-9" delay={80}>
          <p className="text-xl font-light leading-relaxed md:text-2xl">{project.description}</p>
          <div className="mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-foreground px-10 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent"
            >
              Start a Similar Project
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Gallery (additional images if present) */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="px-6 pb-16 md:px-12 md:pb-24">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((img, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="overflow-hidden bg-secondary">
                  <img
                    src={img}
                    alt={`${project.title} — view ${i + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next navigation */}
      <nav className="border-t border-border">
        <div className="grid grid-cols-2">
          {prev ? (
            <Link
              to="/portfolio/$slug"
              params={{ slug: prev.slug }}
              className="group flex flex-col gap-3 border-r border-border p-8 transition-colors hover:bg-secondary md:p-12"
            >
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
                Previous
              </span>
              <span className="text-lg font-bold uppercase tracking-tight">{prev.title}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] opacity-40">{prev.meta}</span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              to="/portfolio/$slug"
              params={{ slug: next.slug }}
              className="group flex flex-col items-end gap-3 p-8 text-right transition-colors hover:bg-secondary md:p-12"
            >
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">
                Next
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="text-lg font-bold uppercase tracking-tight">{next.title}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] opacity-40">{next.meta}</span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </nav>

      {/* Back link */}
      <div className="border-t border-border px-6 py-8 md:px-12">
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] opacity-50 transition-opacity hover:opacity-100"
        >
          <ArrowLeft className="size-3.5" />
          All Projects
        </Link>
      </div>
    </>
  );
}
