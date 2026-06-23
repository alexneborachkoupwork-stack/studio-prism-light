import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const Route = createFileRoute("/hire")({
  head: () => ({
    meta: [
      { title: "Hire Alex Nebo — Architectural Visualizer & 3D Artist, Portugal" },
      {
        name: "description",
        content:
          "Hire Alex Nebo — architectural visualizer and 3D artist based in Portugal. Available for architectural rendering, interior & exterior design, BIM documentation, 3D walkthrough video, and AI creative projects. Remote worldwide.",
      },
      { property: "og:title", content: "Hire Alex Nebo — Architectural Visualizer & 3D Artist, Madeira Portugal" },
      { property: "og:description", content: "Book Alex Nebo for architectural visualization, 3D rendering, BIM, walkthrough video, or brand design. Based in Madeira, Portugal. Available for remote projects worldwide." },
    ],
    links: [{ rel: "canonical", href: `${site.url}/hire` }],
  }),
  component: Hire,
});

const offerings = [
  { title: "Architecture", description: "Concept to construction-ready documentation." },
  { title: "Visualization", description: "Photoreal renders, cinemagraphs, walkthroughs." },
  { title: "Branding", description: "Identity systems for studios and developments." },
  { title: "AI Creative Solutions", description: "Custom image, video, and automation workflows." },
];

const included = [
  "Dedicated single point of contact",
  "Transparent fixed-scope proposals",
  "Source files and full delivery package",
  "Async-friendly across time zones",
];

function Hire() {
  return (
    <>
      <PageHeader
        index="Hire Me"
        title="Bring Your Vision to Life"
        intro="Ready to start? Whether it's a single render or a full design system, let's scope it together."
      />

      {/* Offerings */}
      <section className="px-6 pb-20 md:px-12 md:pb-24">
        <div className="grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((o, i) => (
            <Reveal
              key={o.title}
              delay={i * 70}
              className="flex flex-col gap-4 border-b border-r border-border p-8 transition-colors hover:bg-secondary"
            >
              <span className="font-mono text-xs opacity-30">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="text-xl font-bold uppercase tracking-tight">{o.title}</h2>
              <p className="text-sm text-muted-foreground">{o.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What's included */}
      <section className="border-t border-border px-6 py-20 md:px-12 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">How we work</span>
            <h2 className="mt-4 text-3xl font-bold uppercase leading-tight tracking-tighter sm:text-4xl">
              Considered, transparent, on time
            </h2>
          </Reveal>
          <Reveal className="md:col-span-7" delay={120}>
            <ul className="flex flex-col">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-4 border-b border-border py-5 text-sm">
                  <Check className="size-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-center border-t border-border px-6 py-28 text-center md:px-12 md:py-40">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.4em]">Ready when you are</span>
          <h2 className="mt-8 max-w-4xl text-4xl font-bold uppercase leading-[0.95] tracking-tighter sm:text-6xl md:text-7xl">
            Ready to Bring Your Vision to Life?
          </h2>
        </Reveal>
        <Reveal delay={150} className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link
            to="/contact"
            className="group flex items-center justify-center gap-3 bg-foreground px-12 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent"
          >
            Book a Discovery Call
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/contact"
            className="flex items-center justify-center gap-3 border border-foreground/20 px-12 py-6 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-background"
          >
            Start a Project
          </Link>
        </Reveal>
      </section>
    </>
  );
}
