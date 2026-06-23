import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PortableTextRenderer } from "@/components/PortableTextRenderer";
import { projects as staticProjects } from "@/lib/content";
import { getProjects, getProject, toDisplayProject, type DisplayProject } from "@/lib/sanity";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const fetchProjectPage = createServerFn({ method: "POST" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const [allResult, oneResult] = await Promise.allSettled([
      getProjects(),
      getProject(slug),
    ]);

    if (allResult.status === "rejected") console.error("[getProjects]", allResult.reason);
    if (oneResult.status === "rejected") console.error("[getProject]", oneResult.reason);

    const rawAll = allResult.status === "fulfilled" ? allResult.value : [];
    // Fall back to list entry if getProject threw OR returned null (e.g. CDN miss, slug mismatch)
    const rawOne =
      oneResult.status === "fulfilled" && oneResult.value !== null
        ? oneResult.value
        : rawAll.find((p) => p.slug === slug) ?? null;

    return {
      allProjects: rawAll.length > 0 ? rawAll.map(toDisplayProject) : null,
      project: rawOne ? toDisplayProject(rawOne) : null,
    };
  });

export const Route = createFileRoute("/portfolio/$slug")({
  loader: async ({ params }) => {
    try {
      return await fetchProjectPage({ data: params.slug });
    } catch (err) {
      console.error("[portfolio.$slug loader]", err);
      return { allProjects: null, project: null };
    }
  },
  head: ({ params }) => ({
    links: [{ rel: "canonical", href: `${site.url}/portfolio/${params.slug}` }],
  }),
  component: ProjectDetail,
});

type BodyBlock = { _type: string; _key?: string; [key: string]: unknown };
type BodySegment =
  | { type: "text"; blocks: unknown[] }
  | { type: "gallery"; block: BodyBlock };

function splitBody(body: unknown[]): BodySegment[] {
  const segments: BodySegment[] = [];
  let textBuffer: unknown[] = [];
  for (const block of body) {
    const b = block as BodyBlock;
    if (b._type === "gallery") {
      if (textBuffer.length > 0) {
        segments.push({ type: "text", blocks: textBuffer });
        textBuffer = [];
      }
      segments.push({ type: "gallery", block: b });
    } else {
      textBuffer.push(block);
    }
  }
  if (textBuffer.length > 0) segments.push({ type: "text", blocks: textBuffer });
  return segments;
}

type GalleryImage = { _key?: string; caption?: string; asset?: { url?: string; _id?: string } };

function ProjectGallery({ block }: { block: BodyBlock }) {
  const images = ((block.images ?? []) as GalleryImage[]).filter((img) => !!img?.asset);
  if (images.length === 0) return null;
  const cols = (block.columns as number) ?? 2;
  const colClass =
    cols === 3 ? "grid-cols-1 sm:grid-cols-3" :
    cols === 2 ? "grid-cols-1 sm:grid-cols-2" :
    "grid-cols-1";
  return (
    <Reveal>
      <div className={`grid gap-1 ${colClass}`}>
        {images.map((img, i) => (
          <figure key={img._key ?? i}>
            <div className="overflow-hidden bg-secondary">
              <img
                src={img.asset?.url ?? ""}
                alt={img.caption ?? ""}
                loading="lazy"
                className="w-full object-cover"
              />
            </div>
            {img.caption && (
              <p className="mt-2 px-4 font-mono text-[9px] uppercase tracking-[0.1em] opacity-40">
                {img.caption}
              </p>
            )}
          </figure>
        ))}
      </div>
    </Reveal>
  );
}

function ProjectDetail() {
  const { slug } = Route.useParams();
  const { allProjects: sanityAll, project: sanityProject } = Route.useLoaderData();

  const allProjects: DisplayProject[] =
    sanityAll ?? (staticProjects as unknown as DisplayProject[]);

  const project: DisplayProject =
    sanityProject ??
    allProjects.find((p) => p.slug === slug) ??
    (staticProjects as unknown as DisplayProject[]).find((p) => p.slug === slug) ??
    (() => { throw notFound(); })();

  const index = allProjects.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? allProjects[index - 1] : null;
  const next = index < allProjects.length - 1 ? allProjects[index + 1] : null;

  const related = allProjects
    .filter((p) => p.slug !== slug && p.category === project.category)
    .slice(0, 2);

  const projectIndex = String(index + 1).padStart(2, "0");

  // Adaptive metadata — only include fields that have meaningful content
  const metaCells = [
    project.client ? { label: "Client", value: project.client } : null,
    project.year ? { label: "Year", value: String(project.year) } : null,
    { label: "Category", value: project.category },
    project.software?.length > 0
      ? { label: "Tools", value: project.software.slice(0, 3).join(" / ") }
      : null,
  ].filter((x): x is { label: string; value: string } => x !== null);

  const hasBody = Array.isArray(project.body) && project.body.length > 0;
  const hasTags = Array.isArray(project.tags) && project.tags.length > 0;
  const hasSoftwareList = Array.isArray(project.software) && project.software.length > 0;

  const pageTitle = `${project.title} — Alex Nebo`;
  const pageDesc = project.description.slice(0, 155);

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      {project.image && <meta property="og:image" content={project.image} />}
      {project.image && <meta name="twitter:image" content={project.image} />}

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        {project.video ? (
          <video
            src={project.video}
            poster={project.image}
            muted
            loop
            autoPlay
            playsInline
            className="h-full w-full object-cover"
          />
        ) : project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-secondary" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

        {/* Top strip */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6 md:p-10">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-3" />
            Portfolio
          </Link>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            {projectIndex} / {String(allProjects.length).padStart(2, "0")}
          </span>
        </div>

        {/* Bottom content */}
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 lg:p-16">
          <Reveal>
            <span className="inline-block border border-white/30 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.25em] text-white/60">
              {project.category}
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-4 max-w-4xl text-5xl font-bold uppercase leading-[0.88] tracking-tighter text-white sm:text-7xl md:text-8xl lg:text-[clamp(4rem,9vw,8rem)]">
              {project.title}
            </h1>
          </Reveal>
          {(project.client || project.year) && (
            <Reveal delay={160} className="mt-6 flex flex-wrap items-center gap-4">
              {project.client && (
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                  {project.client}
                </span>
              )}
              {project.client && project.year && (
                <span className="text-white/20">·</span>
              )}
              {project.year && (
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                  {project.year}
                </span>
              )}
            </Reveal>
          )}
        </div>
      </section>

      {/* ── Metadata strip ───────────────────────────────────────────────── */}
      {metaCells.length > 0 && (
        <section className="border-b border-border">
          <div
            className={cn(
              "grid divide-x divide-border",
              metaCells.length === 2 && "grid-cols-2",
              metaCells.length === 3 && "grid-cols-3",
              metaCells.length >= 4 && "grid-cols-2 md:grid-cols-4",
            )}
          >
            {metaCells.map(({ label, value }) => (
              <div key={label} className="px-6 py-5 md:px-8 md:py-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                  {label}
                </p>
                <p className="mt-2 text-sm font-bold uppercase tracking-tight">{value}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Lead / Description ───────────────────────────────────────────── */}
      {project.description && (
        <section className="px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left sidebar — tags + software */}
            {(hasTags || hasSoftwareList) && (
              <Reveal className="lg:col-span-3 flex flex-col gap-8">
                {hasTags && (
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      Scope
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags!.map((tag) => (
                        <span
                          key={tag}
                          className="bg-secondary px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {hasSoftwareList && (
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      Software
                    </p>
                    <div className="mt-4 flex flex-col gap-1.5">
                      {project.software.map((s) => (
                        <span key={s} className="font-mono text-[10px] uppercase tracking-[0.1em]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </Reveal>
            )}

            {/* Description */}
            <Reveal
              className={cn(
                hasTags || hasSoftwareList ? "lg:col-span-9" : "lg:col-span-12",
              )}
              delay={80}
            >
              <p className="text-2xl font-light leading-relaxed text-foreground/80 md:text-3xl lg:text-4xl">
                {project.description}
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── Sidebar-less tags (when no description) ─────────────────────── */}
      {!project.description && hasTags && (
        <section className="px-6 py-12 md:px-10 lg:px-16">
          <div className="flex flex-wrap gap-2">
            {project.tags!.map((tag) => (
              <span
                key={tag}
                className="bg-secondary px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.15em]"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ── Rich body (Portable Text) ─────────────────────────────────────── */}
      {hasBody && splitBody(project.body!).map((seg, i) =>
        seg.type === "gallery" ? (
          <section key={i} className="w-full">
            <ProjectGallery block={seg.block} />
          </section>
        ) : (
          <section key={i} className="px-6 pb-16 pt-4 md:px-10 md:pb-24 lg:px-16">
            <div className="mx-auto max-w-3xl">
              <PortableTextRenderer value={seg.blocks} />
            </div>
          </section>
        )
      )}

      {/* ── Client testimonial ───────────────────────────────────────────── */}
      {project.testimonial && (
        <section className="border-y border-border px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <Reveal className="mx-auto max-w-4xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Client Feedback
            </span>
            <blockquote className="mt-8 text-2xl font-light leading-relaxed md:text-3xl lg:text-4xl">
              "{project.testimonial.quote}"
            </blockquote>
            <div className="mt-10 flex items-center gap-4">
              {project.testimonial.photoUrl && (
                <img
                  src={project.testimonial.photoUrl}
                  alt={project.testimonial.author}
                  className="size-12 rounded-full object-cover"
                />
              )}
              <div>
                <p className="font-bold uppercase tracking-tight">
                  {project.testimonial.author}
                </p>
                {(project.testimonial.role || project.testimonial.company) && (
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    {[project.testimonial.role, project.testimonial.company]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* ── Related projects ─────────────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="px-6 py-20 md:px-10 md:py-28 lg:px-16">
          <Reveal className="mb-10 flex items-baseline justify-between border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted-foreground">Related</span>
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Same Discipline</h2>
            </div>
            <Link
              to="/portfolio"
              className="hidden font-mono text-[10px] uppercase tracking-[0.2em] underline-offset-4 hover:underline md:inline"
            >
              All Projects →
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link to="/portfolio/$slug" params={{ slug: p.slug }} className="group block">
                  <div className="overflow-hidden bg-secondary">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className={cn(
                        "w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105",
                        p.aspect,
                      )}
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between">
                    <div>
                      <h3 className="font-bold uppercase tracking-tight">{p.title}</h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                        {p.meta}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="border-t border-border px-6 py-20 text-center md:px-10 md:py-28">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Like what you see?
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold uppercase leading-tight tracking-tighter md:text-5xl">
            Start a similar project
          </h2>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 bg-foreground px-12 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent"
          >
            Get in Touch <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
      </section>

      {/* ── Prev / Next ──────────────────────────────────────────────────── */}
      <nav className="border-t border-border">
        <div className="grid grid-cols-2">
          {prev ? (
            <Link
              to="/portfolio/$slug"
              params={{ slug: prev.slug }}
              className="group relative overflow-hidden border-r border-border"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <img src={prev.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-background/85" />
              </div>
              <div className="relative flex flex-col gap-3 p-8 md:p-12">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
                  Previous
                </span>
                <span className="text-lg font-bold uppercase tracking-tight">{prev.title}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  {prev.meta}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              to="/portfolio/$slug"
              params={{ slug: next.slug }}
              className="group relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <img src={next.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-background/85" />
              </div>
              <div className="relative flex flex-col items-end gap-3 p-8 text-right md:p-12">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Next
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="text-lg font-bold uppercase tracking-tight">{next.title}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  {next.meta}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </nav>
    </>
  );
}
