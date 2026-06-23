import { createFileRoute, Link } from "@tanstack/react-router";
import portrait from "@/assets/portrait.jpg";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { skills, software, experience, certifications } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Alex Nebo — Architectural Designer & 3D Visualizer, Madeira Portugal" },
      {
        name: "description",
        content:
          "Meet Alex Nebo — multidisciplinary architectural designer and 3D visualizer based in Madeira, Portugal. Architecture, rendering, BIM, brand design, and AI creative work. Available for remote projects worldwide.",
      },
      { property: "og:title", content: "About Alex Nebo — Architectural Designer & Visualizer, Madeira" },
      { property: "og:description", content: "Architectural designer and 3D visualizer based in Madeira, Portugal. Specialising in visualization, BIM, interior & exterior design, and AI creative work." },
      { property: "og:image", content: `${site.url}${portrait}` },
      { name: "twitter:image", content: `${site.url}${portrait}` },
    ],
    links: [{ rel: "canonical", href: `${site.url}/about` }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHeader
        index="About"
        title="The Studio"
        intro={`Creative director and architectural designer based in ${site.location}, blending technical precision with an artist's eye.`}
      />

      {/* Bio + portrait */}
      <section className="grid grid-cols-1 gap-12 px-6 pb-24 md:grid-cols-12 md:px-12 md:pb-32">
        <Reveal className="md:col-span-5">
          <div className="overflow-hidden bg-secondary">
            <img
              src={portrait}
              alt="Portrait of Alex Nebo"
              loading="lazy"
              width={960}
              height={1200}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal className="flex flex-col justify-center gap-8 md:col-span-7" delay={120}>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">Biography</span>
            <p className="mt-4 text-xl font-light leading-relaxed md:text-2xl">
              I work at the intersection of architecture and digital craft — designing spaces,
              visualizing them with cinematic fidelity, and shaping the brands that surround them.
            </p>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">Philosophy</span>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Restraint is a tool. Every project starts from the essential — structure, light, and
              proportion — and grows only as far as the idea demands. Technical rigor and creative
              experimentation are not opposites; together they make work that is both buildable and
              memorable. AI extends that practice, accelerating ideation without diluting intent.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section className="border-t border-border px-6 py-20 md:px-12 md:py-24">
        <Reveal className="mb-10 flex items-center gap-3 border-b border-border pb-4">
          <span className="font-mono text-xs opacity-40">01/</span>
          <h2 className="text-3xl font-bold uppercase tracking-tighter">Skills</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-x-12 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <Reveal
              key={skill}
              delay={(i % 4) * 60}
              className="flex items-center justify-between border-b border-border py-4 text-sm font-bold uppercase tracking-tight"
            >
              <span>{skill}</span>
              <span className="font-mono text-[10px] opacity-30">{String(i + 1).padStart(2, "0")}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Software */}
      <section className="border-t border-border px-6 py-20 md:px-12 md:py-24">
        <Reveal className="mb-10 flex items-center gap-3 border-b border-border pb-4">
          <span className="font-mono text-xs opacity-40">02/</span>
          <h2 className="text-3xl font-bold uppercase tracking-tighter">Software Stack</h2>
        </Reveal>
        <div className="flex flex-wrap gap-2">
          {software.map((tool, i) => (
            <Reveal
              key={tool}
              delay={(i % 8) * 40}
              className="border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors hover:bg-foreground hover:text-background"
            >
              {tool}
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience timeline */}
      <section className="border-t border-border px-6 py-20 md:px-12 md:py-24">
        <Reveal className="mb-10 flex items-center gap-3 border-b border-border pb-4">
          <span className="font-mono text-xs opacity-40">03/</span>
          <h2 className="text-3xl font-bold uppercase tracking-tighter">Experience</h2>
        </Reveal>
        <div className="flex flex-col">
          {experience.map((item, i) => (
            <Reveal
              key={item.role}
              delay={i * 80}
              className="grid grid-cols-1 gap-2 border-b border-border py-8 md:grid-cols-12 md:gap-8"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] opacity-40 md:col-span-3">
                {item.year}
              </span>
              <div className="md:col-span-9">
                <h3 className="text-xl font-bold uppercase tracking-tight">{item.role}</h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] opacity-40">{item.place}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="border-t border-border px-6 py-20 md:px-12 md:py-24">
        <Reveal className="mb-10 flex items-center gap-3 border-b border-border pb-4">
          <span className="font-mono text-xs opacity-40">04/</span>
          <h2 className="text-3xl font-bold uppercase tracking-tighter">Certifications</h2>
        </Reveal>
        <ul className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
          {certifications.map((cert) => (
            <li key={cert} className="bg-background p-8 text-sm font-bold uppercase tracking-tight">
              {cert}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border px-6 py-24 text-center md:px-12 md:py-32">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold uppercase leading-tight tracking-tighter sm:text-5xl">
            Let's work together
          </h2>
          <Link
            to="/contact"
            className="mt-10 inline-flex bg-foreground px-12 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent"
          >
            Get in Touch
          </Link>
        </Reveal>
      </section>
    </>
  );
}
