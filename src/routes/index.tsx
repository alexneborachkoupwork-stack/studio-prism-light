import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { HeroScrollShowcase } from "@/components/HeroScrollShowcase";
import { site } from "@/lib/site";
import { projects, services, processSteps, testimonials } from "@/lib/content";
import { getFeaturedProjects, toDisplayProject, type DisplayProject } from "@/lib/sanity";

const fetchFeatured = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const raw = await getFeaturedProjects();
    return raw.length > 0 ? raw.map(toDisplayProject) : null;
  } catch {
    return null;
  }
});

export const Route = createFileRoute("/")({
  loader: async () => {
    const sanityFeatured = await fetchFeatured();
    return { sanityFeatured };
  },
  head: () => ({
    meta: [
      { title: "Alex Nebo — Architectural Visualization & 3D Rendering · Madeira, Portugal" },
      {
        name: "description",
        content:
          "Madeira-based architectural designer and 3D visualizer. Photorealistic rendering, interior & exterior design, BIM, 3D walkthroughs, and AI-powered creative work. Available worldwide.",
      },
      { property: "og:title", content: "Alex Nebo — Architectural Visualization & 3D Rendering · Madeira" },
      {
        property: "og:description",
        content: "Photorealistic 3D rendering, architectural visualization, interior & exterior design, BIM, and AI creative services from Madeira, Portugal.",
      },
      ...(projects[0] ? [
        { property: "og:image", content: `${site.url}${projects[0].image}` },
        { name: "twitter:image", content: `${site.url}${projects[0].image}` },
      ] : []),
    ],
    links: [{ rel: "canonical", href: site.url }],
  }),
  component: Home,
});

const HERO_SLUGS = new Set([
  "villa-monolith",
  "horizon-dusk",
  "nadir-interior",
  "lunar-pavilion",
  "shadow-study",
]);
const featured = projects.filter((p) => !HERO_SLUGS.has(p.slug));

function Home() {
  const { sanityFeatured } = Route.useLoaderData();

  // Use Sanity featured projects when available; fall back to static non-hero projects
  type AnyProject = DisplayProject | (typeof projects)[number];
  const featured: AnyProject[] = sanityFeatured ?? projects.filter((p) => !HERO_SLUGS.has(p.slug));

  return (
    <>
      {/* Hero — scroll-driven showcase */}
      <HeroScrollShowcase />

      {/* Featured Work */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <Reveal className="mb-12 flex items-baseline justify-between border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs opacity-40">01/</span>
            <h2 className="text-3xl font-bold uppercase tracking-tighter md:text-4xl">Selected Works</h2>
          </div>
          <Link
            to="/portfolio"
            className="hidden font-mono text-[10px] uppercase tracking-[0.2em] underline-offset-4 hover:underline md:inline"
          >
            All Projects →
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
          {featured.map((project, i) => {
            return (
              <Reveal key={project.slug} delay={i * 80}>
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: project.slug }}
                  className="group block cursor-pointer"
                >
                  <div className="overflow-hidden bg-secondary">
                    {project.video ? (
                      <video
                        src={project.video}
                        poster={project.image}
                        muted
                        loop
                        playsInline
                        autoPlay
                        className="w-full aspect-[4/3] object-cover"
                      />
                    ) : (
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.category} by Alex Nebo`}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="mt-5 flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-bold uppercase tracking-tight">{project.title}</h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] opacity-40">
                        {project.meta} / {project.year}
                      </p>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Services preview */}
      <section className="border-t border-border px-6 py-24 md:px-12 md:py-32">
        <Reveal className="mb-12 flex items-baseline justify-between border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs opacity-40">02/</span>
            <h2 className="text-3xl font-bold uppercase tracking-tighter md:text-4xl">Capabilities</h2>
          </div>
          <Link
            to="/services"
            className="hidden font-mono text-[10px] uppercase tracking-[0.2em] underline-offset-4 hover:underline md:inline"
          >
            All Services →
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, i) => (
            <Reveal
              key={service.index}
              delay={i * 60}
              className="group flex flex-col gap-4 border-b border-r border-border p-8 transition-colors hover:bg-secondary"
            >
              <div className="flex items-center gap-3">
                <service.icon className="size-4 opacity-50" aria-hidden="true" />
                <span className="font-mono text-xs opacity-30">{service.index}</span>
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight">{service.title}</h3>
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-foreground px-6 py-24 text-background md:px-12 md:py-32">
        <div className="mb-16 flex items-center gap-3 border-b border-white/10 pb-4">
          <span className="font-mono text-xs opacity-40">03/</span>
          <h2 className="text-3xl font-bold uppercase tracking-tighter md:text-4xl">Working Method</h2>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-3 lg:grid-cols-6">
          {processSteps.map((step, i) => (
            <Reveal key={step.index} delay={i * 70} className="flex flex-col gap-4">
              <span className="font-mono text-xs opacity-30">{step.index}</span>
              <div className="h-px w-full bg-white/10" />
              <h4 className="text-sm font-bold uppercase tracking-[0.12em]">{step.title}</h4>
              <p className="text-[11px] leading-relaxed opacity-60">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <Reveal className="mb-12 flex items-center gap-3 border-b border-border pb-4">
          <span className="font-mono text-xs opacity-40">04/</span>
          <h2 className="text-3xl font-bold uppercase tracking-tighter md:text-4xl">Client Voices</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 80} className="flex flex-col justify-between gap-8 bg-background p-8">
              <p className="text-lg font-light leading-relaxed">"{t.review}"</p>
              <div className="flex items-center gap-4">
                {t.photo ? (
                  <img
                    src={t.photo}
                    alt={t.name}
                    className="size-10 rounded-full object-cover"
                  />
                ) : (
                  <div
                    className="flex size-10 shrink-0 items-center justify-center bg-secondary font-mono text-xs uppercase tracking-wider"
                    aria-hidden="true"
                  >
                    {t.name.split(" ").map((n) => n[0]).filter(Boolean).join("").slice(0, 2)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold uppercase tracking-tight">{t.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] opacity-40">
                    {t.position}, {t.company}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-center px-6 py-32 text-center md:px-12 md:py-48">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.4em]">Ready to collaborate?</span>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-8 max-w-4xl text-4xl font-bold uppercase leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl">
            Let's Build Something Exceptional
          </h2>
        </Reveal>
        <Reveal delay={200} className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link
            to="/hire"
            className="group flex items-center justify-center gap-3 bg-foreground px-12 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent"
          >
            Start a Project
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/contact"
            className="flex items-center justify-center gap-3 border border-foreground/20 px-12 py-6 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background"
          >
            Get in Touch
          </Link>
        </Reveal>
      </section>
    </>
  );
}
