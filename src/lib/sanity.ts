import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

const PROJECT_ID = "9zx30tda";
const DATASET = "production";
const API_VERSION = "2025-06-22";
const CDN_HOST = `https://${PROJECT_ID}.apicdn.sanity.io`;
const API_HOST = `https://${PROJECT_ID}.api.sanity.io`;

// cdn=true (default) uses the Sanity CDN — fast, but may lag a few seconds after publish.
// cdn=false hits the live API — always fresh, used for single-document lookups.
async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  cdn = true,
): Promise<T> {
  const host = cdn ? CDN_HOST : API_HOST;
  const url = new URL(`${host}/v${API_VERSION}/data/query/${DATASET}`);
  url.searchParams.set("query", query);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(`$${k}`, JSON.stringify(v));
  }
  const res = await fetch(url.toString());
  if (!res.ok) {
    const text = await res.text();
    console.error(`[sanity] ${res.status} — ${url.toString()}\n${text}`);
    throw new Error(`Sanity ${res.status}`);
  }
  const json = (await res.json()) as { result: T };
  return json.result;
}

// Image URL builder (pure URL construction — no HTTP calls).
const builder = imageUrlBuilder({ projectId: PROJECT_ID, dataset: DATASET });

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

// ── Types ─────────────────────────────────────────────────────────────────────

export interface SanityProject {
  _id: string;
  title: string;
  slug: string;
  category: string;
  year: number;
  client?: string;
  software?: string[];
  tags?: string[];
  featured?: boolean;
  order?: number;
  span: "wide" | "md" | "tall" | "sm";
  aspect: string;
  coverImage: SanityImageSource & { alt?: string };
  coverVideo?: { asset: { url: string } };
  meta?: string;
  excerpt?: string;
  body?: unknown[];
  testimonial?: {
    quote: string;
    author: string;
    role?: string;
    company?: string;
    photo?: SanityImageSource;
  };
}

export interface SanityService {
  _id: string;
  index: string;
  title: string;
  description: string;
  items?: string[];
  icon?: string;
  order?: number;
}

export interface SanityTestimonial {
  _id: string;
  name: string;
  position?: string;
  company?: string;
  review: string;
  photo?: SanityImageSource;
  order?: number;
}

export interface SanityProcessStep {
  _id: string;
  index: string;
  title: string;
  description?: string;
  order?: number;
}

export interface SanitySiteSettings {
  name?: string;
  shortName?: string;
  edition?: string;
  roles?: string;
  positioning?: string;
  location?: string;
  availability?: string;
  url?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  portrait?: SanityImageSource;
  bio?: unknown[];
  social?: {
    instagram?: string;
    linkedin?: string;
    behance?: string;
  };
}

// ── GROQ queries ─────────────────────────────────────────────────────────────

const PROJECT_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  category,
  year,
  client,
  software,
  tags,
  featured,
  order,
  span,
  aspect,
  coverImage,
  coverVideo { asset-> { url } },
  meta,
  excerpt,
  testimonial { quote, author, role, company, photo }
`;

const PROJECT_BODY_FIELDS = `
  ${PROJECT_FIELDS},
  body[] {
    ...,
    asset->,
    images[] { ..., asset-> },
    file { asset-> { url } },
    poster { ..., asset-> }
  }
`;

export async function getProjects(): Promise<SanityProject[]> {
  return sanityFetch<SanityProject[]>(
    `*[_type == "project"] | order(order asc, _createdAt asc) { ${PROJECT_FIELDS} }`
  );
}

export async function getFeaturedProjects(): Promise<SanityProject[]> {
  return sanityFetch<SanityProject[]>(
    `*[_type == "project" && featured == true] | order(order asc) { ${PROJECT_FIELDS} }`
  );
}

export async function getProject(slug: string): Promise<SanityProject | null> {
  return sanityFetch<SanityProject | null>(
    `*[_type == "project" && slug.current == $slug][0] { ${PROJECT_BODY_FIELDS} }`,
    { slug },
    false, // bypass CDN — always fresh after publish
  );
}

export async function getServices(): Promise<SanityService[]> {
  return sanityFetch<SanityService[]>(
    `*[_type == "service"] | order(order asc, index asc) { _id, index, title, description, items, icon, order }`
  );
}

export async function getTestimonials(): Promise<SanityTestimonial[]> {
  return sanityFetch<SanityTestimonial[]>(
    `*[_type == "testimonial"] | order(order asc) { _id, name, position, company, review, photo, order }`
  );
}

export async function getProcessSteps(): Promise<SanityProcessStep[]> {
  return sanityFetch<SanityProcessStep[]>(
    `*[_type == "processStep"] | order(order asc, index asc) { _id, index, title, description, order }`
  );
}

export async function getSiteSettings(): Promise<SanitySiteSettings | null> {
  return sanityFetch<SanitySiteSettings | null>(`*[_type == "siteSettings"][0]`);
}

// ── Display adapter ───────────────────────────────────────────────────────────

export interface DisplayProject {
  slug: string;
  title: string;
  category: string;
  meta: string;
  year: number;
  client: string;
  software: string[];
  tags?: string[];
  image: string;
  video?: string;
  description: string;
  span: string;
  aspect: string;
  body?: unknown[];
  testimonial?: {
    quote: string;
    author: string;
    role?: string;
    company?: string;
    photoUrl?: string;
  };
}

export function toDisplayProject(p: SanityProject): DisplayProject {
  return {
    slug: p.slug,
    title: p.title,
    category: p.category,
    meta: p.meta ?? p.category,
    year: p.year,
    client: p.client ?? "",
    software: p.software ?? [],
    tags: p.tags,
    image: p.coverImage ? urlFor(p.coverImage).width(1400).url() : "",
    video: p.coverVideo?.asset?.url,
    description: p.excerpt ?? "",
    span: p.span ?? "md",
    aspect: p.aspect ?? "aspect-[16/10]",
    body: p.body,
    testimonial: p.testimonial
      ? {
          ...p.testimonial,
          photoUrl: p.testimonial.photo
            ? urlFor(p.testimonial.photo).width(120).height(120).url()
            : undefined,
        }
      : undefined,
  };
}
