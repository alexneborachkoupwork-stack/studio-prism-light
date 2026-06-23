import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import "@fontsource/inter-tight/300.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/700.css";
import "@fontsource/jetbrains-mono/400.css";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { Toaster } from "../components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Error 404
        </span>
        <h1 className="mt-4 text-6xl font-bold uppercase tracking-tighter">Lost in space</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex bg-foreground px-8 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold uppercase tracking-tighter">This page didn't load</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Something went wrong on our end. Try refreshing or head back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="bg-foreground px-8 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-background transition-colors hover:bg-accent"
          >
            Try again
          </button>
          <a
            href="/"
            className="border border-input px-8 py-4 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors hover:bg-secondary"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Alex Nebo — Creative Director & Architectural Designer" },
      {
        name: "description",
        content:
          "Multidisciplinary creative studio in Madeira, Portugal — architecture, 3D visualization, brand design, and AI-powered creativity.",
      },
      { name: "author", content: "Alex Nebo" },
      { property: "og:title", content: "Alex Nebo — Architectural Visualization & 3D Rendering · Madeira" },
      {
        property: "og:description",
        content:
          "Madeira-based architectural designer and visualizer. Photorealistic 3D rendering, interior & exterior design, BIM, walkthroughs, and AI-powered creative work.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Alex Nebo Studio" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:creator", content: "@alexnebo" },
      { name: "geo.region", content: "PT-30" },
      { name: "geo.placename", content: "Madeira, Portugal" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const schemaOrg = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://studio.maillab.live/#person",
      name: "Alex Nebo",
      alternateName: "Oleksandr Neborachko",
      url: "https://studio.maillab.live",
      image: "https://studio.maillab.live/portrait.jpg",
      jobTitle: "Architectural Designer & Visualizer",
      description:
        "Multidisciplinary architectural designer and 3D visualizer based in Madeira, Portugal. Specialising in architectural visualization, 3D rendering, interior & exterior design, BIM/CAD, and AI creative work.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Madeira",
        addressCountry: "PT",
      },
      sameAs: [
        "https://linkedin.com/in/alex-neborachko-3b6a89388",
      ],
      knowsAbout: [
        "Architectural Visualization",
        "3D Rendering",
        "Interior Design",
        "Exterior Design",
        "BIM Engineering",
        "3D Modeling",
        "3D Walkthrough Video",
        "Brand Design",
        "Graphic Design",
        "AI Image Generation",
        "Photography",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://studio.maillab.live/#studio",
      name: "Alex Nebo Studio",
      url: "https://studio.maillab.live",
      founder: { "@id": "https://studio.maillab.live/#person" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Madeira",
        addressCountry: "PT",
      },
      areaServed: "Worldwide",
      serviceType: [
        "Architectural Visualization",
        "3D Rendering",
        "Interior Design",
        "Exterior Design",
        "BIM Documentation",
        "3D Walkthrough Video",
        "Brand Identity Design",
        "AI Creative Services",
      ],
      priceRange: "$$",
    },
  ],
};

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      <main className="min-h-screen">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <SiteFooter />
      <Toaster />
    </QueryClientProvider>
  );
}
