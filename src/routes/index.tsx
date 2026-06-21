import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { projects, services, processSteps, testimonials } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mário Reis — Creative Director & Architectural Designer" },
      {
        name: "description",
        content:
          "Vision-first creative studio in Madeira, Portugal. Architecture, 3D visualization, brand design, and AI-powered creativity.",
      },
      { property: "og:title", content: "Mário Reis — Creative Studio, Madeira" },
      {
        property: "og:description",
        content: "Architecture, visualization, branding, and AI creative services.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: Home,
});

const featured = projects.slice(0, 4);

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-screen min-h-[640px] flex-col justify-end overflow-hidden p-6 md:p-12">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Minimalist architectural gallery interior with raking sunlight"
            width={1920}
            height={1080}
            className="h-full w-full object-cover brightness-90 contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
        </div>

        <div className="relative z-10 w-full max-w-6xl">
          <div className="flex flex-col gap-6">
            <span
              className="reveal is-visible font-mono text-xs uppercase tracking-[0.4em] text-white/85"
              style={{ animationDelay: "150ms" }}
            >
              {site.roles}
            </span>
            <h1
              className="reveal is-visible text-6xl font-bold uppercase leading-[0.85] tracking-tighter text-white sm:text-7xl md:text-[9vw]"
              style={{ animationDelay: "300ms" }}
            >
              Silence in
              <br />
              Structure.
            </h1>
            <p
              className="reveal is-visible max-w-md text-sm font-light leading-relaxed text-white/85"
              style={{ animationDelay: "450ms" }}
            >
              {site.positioning}
            </p>
            <div
              className="reveal is-visible mt-4 flex flex-col gap-4 sm:flex-row"
              style={{ animationDelay: "600ms" }}
            >
              <Link
                to="/portfolio"
                className="bg-white px-8 py-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-black transition-colors hover:bg-black hover:text-white"
              >
                View Portfolio
              </Link>
              <Link
                to="/hire"
                className="border border-white/40 px-8 py-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10"
              >
                Hire Me
              </Link>
            </div>
          </div>
        </div>
      </section>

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

        <div className="grid grid-cols-1 gap-x-12 gap-y-20 md:grid-cols-12">
          {featured.map((project, i) => {
            const colSpan =
              project.span === "wide"
                ? "md:col-span-8"
                : project.span === "md"
                  ? "md:col-span-7"
                  : project.span === "tall"
                    ? "md:col-span-5"
                    : "md:col-span-4 md:self-center";
            return (
              <Reveal key={project.slug} className={colSpan} delay={i * 80}>
                <Link to="/portfolio" className="group block cursor-pointer">
                  <div className="overflow-hidden bg-secondary">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className={`w-full ${project.aspect} object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105`}
                    />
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
              <span className="font-mono text-xs opacity-30">{service.index}</span>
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
              <p className="text-lg font-light leading-relaxed">“{t.review}”</p>
              <div>
                <p className="text-sm font-bold uppercase tracking-tight">{t.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] opacity-40">
                  {t.position}, {t.company}
                </p>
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
