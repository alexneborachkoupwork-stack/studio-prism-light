import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Alex Nebo" },
      {
        name: "description",
        content:
          "Architectural design, BIM/CAD engineering, 3D modeling and rendering, brand and graphic design, and AI creative services.",
      },
      { property: "og:title", content: "Services — Alex Nebo" },
      { property: "og:description", content: "Expertise across architecture, visualization, branding, and AI." },
    ],
    links: [{ rel: "canonical", href: `${site.url}/services` }],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHeader
        index="Services"
        title="Expertise Across Scales"
        intro="From technical BIM documentation to high-fidelity AI visualizations — bridging architectural rigor with creative exploration."
      />

      <section className="px-6 pb-24 md:px-12 md:pb-32">
        <div className="grid grid-cols-1 border-l border-t border-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal
              key={service.index}
              delay={(i % 3) * 70}
              className="group flex flex-col gap-6 border-b border-r border-border p-8 transition-colors hover:bg-secondary md:p-10"
            >
              <div className="flex items-center justify-between">
                <service.icon
                  className="size-5 opacity-40 transition-opacity group-hover:opacity-70"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs opacity-20">{service.index}</span>
              </div>
              <h2 className="text-2xl font-bold uppercase tracking-tight">{service.title}</h2>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {service.items.map((item) => (
                  <span
                    key={item}
                    className="border border-border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] opacity-60"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-all group-hover:gap-3"
              >
                Enquire <ArrowRight className="size-3.5" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border px-6 py-24 text-center md:px-12 md:py-32">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold uppercase leading-tight tracking-tighter sm:text-5xl">
            Need a combined scope?
          </h2>
          <p className="mx-auto mt-6 max-w-md text-sm text-muted-foreground">
            Most projects blend several disciplines. Tell me what you're building and I'll shape a tailored proposal.
          </p>
          <Link
            to="/hire"
            className="mt-10 inline-flex items-center gap-3 bg-foreground px-12 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent"
          >
            Start a Project <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
