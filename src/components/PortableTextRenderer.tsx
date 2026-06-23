import { PortableText } from "@portabletext/react";
import type { PortableTextComponents, PortableTextBlock } from "@portabletext/react";
import { urlFor } from "@/lib/sanity";
import { Reveal } from "@/components/Reveal";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-base leading-[1.8] text-foreground/75 md:text-lg">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="pt-6 text-2xl font-bold uppercase tracking-tight md:text-3xl">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="pt-4 text-xl font-bold uppercase tracking-tight">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-foreground py-1 pl-6 text-xl font-light italic leading-relaxed text-foreground/80 md:text-2xl">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold text-foreground">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target={value?.blank ? "_blank" : undefined}
        rel={value?.blank ? "noopener noreferrer" : undefined}
        className="underline underline-offset-4 hover:opacity-70"
      >
        {children}
      </a>
    ),
  },
  types: {
    imageBlock: ({ value }) => {
      if (!value?.asset) return null;
      return (
        <Reveal>
          <figure className={value.fullBleed ? "-mx-6 md:-mx-10 lg:-mx-16" : undefined}>
            <div className={`overflow-hidden bg-secondary ${value.aspect ?? "aspect-[16/10]"}`}>
              <img
                src={urlFor(value).width(1800).url()}
                alt={value.caption ?? ""}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            {value.caption && (
              <figcaption className="mt-3 px-1 font-mono text-[10px] uppercase tracking-[0.15em] opacity-40">
                {value.caption}
              </figcaption>
            )}
          </figure>
        </Reveal>
      );
    },

    videoBlock: ({ value }) => (
      <Reveal>
        <figure>
          <video
            src={value.file?.asset?.url}
            poster={value.poster ? urlFor(value.poster).width(1400).url() : undefined}
            controls
            className="w-full bg-secondary"
          />
          {value.caption && (
            <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.15em] opacity-40">
              {value.caption}
            </figcaption>
          )}
        </figure>
      </Reveal>
    ),

    gallery: ({ value }) => {
      type GalleryImage = {
        _key: string;
        caption?: string;
        asset?: { url?: string; _id?: string; _ref?: string };
      };
      const images = (value.images ?? []).filter(
        (img: GalleryImage) => !!img?.asset,
      );
      if (images.length === 0) return null;
      const colClass =
        value.columns === 3
          ? "grid-cols-1 sm:grid-cols-3"
          : value.columns === 2
            ? "grid-cols-1 sm:grid-cols-2"
            : "grid-cols-1";
      return (
        <Reveal>
          <div className={`grid gap-3 ${colClass}`}>
            {images.map((img: GalleryImage, i: number) => {
              // Use expanded asset URL directly; fall back to urlFor for ref-only assets
              const src =
                img.asset?.url ??
                urlFor({ asset: { _ref: img.asset?._id ?? img.asset?._ref ?? "" } })
                  .width(1400)
                  .url();
              return (
                <figure key={img._key ?? i}>
                  <div className="overflow-hidden bg-secondary">
                    <img
                      src={src}
                      alt={img.caption ?? ""}
                      loading="lazy"
                      className="w-full object-cover"
                    />
                  </div>
                  {img.caption && (
                    <figcaption className="mt-2 font-mono text-[9px] uppercase tracking-[0.1em] opacity-40">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        </Reveal>
      );
    },

    statGrid: ({ value }) => (
      <Reveal>
        <dl className="grid grid-cols-2 gap-px border border-border sm:grid-cols-3">
          {(value.items ?? []).map(
            (item: { _key: string; label: string; value: string }, i: number) => (
              <div key={item._key ?? i} className="flex flex-col gap-1 bg-secondary p-6">
                <dd className="text-2xl font-bold uppercase tracking-tight">{item.value}</dd>
                <dt className="font-mono text-[10px] uppercase tracking-[0.15em] opacity-40">
                  {item.label}
                </dt>
              </div>
            ),
          )}
        </dl>
      </Reveal>
    ),
  },
};

export function PortableTextRenderer({ value }: { value: unknown[] }) {
  return (
    <div className="flex flex-col gap-6 [&>h2]:mt-6 [&>h3]:mt-4">
      <PortableText value={value as PortableTextBlock[]} components={components} />
    </div>
  );
}
