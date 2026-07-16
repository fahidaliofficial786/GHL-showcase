import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  Link,
} from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Blobs } from "@/components/site/Blobs";
import { FloatingContact } from "@/components/site/FloatingContact";
import logoAsset from "@/assets/fhdtech-logo.png.asset.json";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass-strong max-w-md rounded-3xl p-10 text-center">
        <h1 className="font-display text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 font-display text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-white/60">
          This route doesn't exist in the portfolio yet.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-5 py-2.5 text-sm font-medium text-white"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass-strong max-w-md rounded-3xl p-10 text-center">
        <h1 className="font-display text-xl font-semibold">This page didn't load</h1>
        <p className="mt-2 text-sm text-white/60">Try refreshing, or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-5 py-2.5 text-sm font-medium text-white"
          >
            Try again
          </button>
          <a href="/" className="glass rounded-full px-5 py-2.5 text-sm font-medium">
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
      { title: "FHDtech GHL Showcase — GoHighLevel Projects & Automations Portfolio" },
      {
        name: "description",
        content:
          "FHDtech GHL Showcase — a curated portfolio of real GoHighLevel builds: CRMs, sales pipelines, AI voice & SMS automations, funnels, calendars, webhook integrations and SaaS snapshots.",
      },
      { name: "author", content: "FHDtech" },
      { name: "publisher", content: "FHDtech" },
      { name: "generator", content: "TanStack Start" },
      { name: "theme-color", content: "#ffffff" },
      { name: "color-scheme", content: "light" },
      { name: "format-detection", content: "telephone=no" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "referrer", content: "strict-origin-when-cross-origin" },
      { property: "og:site_name", content: "FHDtech GHL Showcase" },
      { property: "og:title", content: "FHDtech GHL Showcase — GoHighLevel Projects & Automations" },
      {
        property: "og:description",
        content:
          "Premium GoHighLevel portfolio: CRM, automations, funnels, AI, pipelines, calendars, forms and SaaS snapshots — with measurable client results.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { property: "og:url", content: "https://ghlshowcase.fhdtech.com" },
      { property: "og:image", content: "https://f988c932-8dd0-4d4f-9251-98bd082523a6.lovableproject.com/__l5e/assets-v1/fadbbbb1-9d30-4fe5-9c8a-8a1094f7e4dc/fhdtech-ghl-showcase-logo.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://f988c932-8dd0-4d4f-9251-98bd082523a6.lovableproject.com/__l5e/assets-v1/fadbbbb1-9d30-4fe5-9c8a-8a1094f7e4dc/fhdtech-ghl-showcase-logo.png" },
      { name: "twitter:site", content: "@fahidali0" },
      { name: "twitter:creator", content: "@fahidali0" },
      { name: "twitter:title", content: "FHDtech GHL Showcase — GoHighLevel Portfolio" },
      { name: "twitter:description", content: "Real GoHighLevel builds, AI automations and SaaS snapshots by FHDtech." },
      // Security-oriented meta (HTTP headers are the real defense; these help defense-in-depth)
      { httpEquiv: "X-UA-Compatible", content: "IE=edge" },
      { httpEquiv: "Content-Security-Policy", content: "upgrade-insecure-requests" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "https://f988c932-8dd0-4d4f-9251-98bd082523a6.lovableproject.com/__l5e/assets-v1/fadbbbb1-9d30-4fe5-9c8a-8a1094f7e4dc/fhdtech-ghl-showcase-logo.png" },
      { rel: "apple-touch-icon", href: "https://f988c932-8dd0-4d4f-9251-98bd082523a6.lovableproject.com/__l5e/assets-v1/fadbbbb1-9d30-4fe5-9c8a-8a1094f7e4dc/fhdtech-ghl-showcase-logo.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://cdn.simpleicons.org", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://www.google.com" },
      { rel: "dns-prefetch", href: "https://cdn.simpleicons.org" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": "https://ghlshowcase.fhdtech.com/#organization",
          name: "FHDtech",
          alternateName: "FHDtech GHL Showcase",
          url: "https://ghlshowcase.fhdtech.com",
          logo: "https://ghlshowcase.fhdtech.com/favicon.ico",
          description:
            "GoHighLevel specialist agency — CRM, sales pipelines, AI voice & SMS automations, funnels, calendars, webhook integrations and SaaS snapshots.",
          founder: { "@type": "Person", name: "Fahid Ali" },
          email: "hello@fhdtech.com",
          areaServed: "Worldwide",
          knowsAbout: [
            "GoHighLevel",
            "CRM Automation",
            "AI Voice Agents",
            "SMS Marketing",
            "A2P 10DLC",
            "Sales Pipelines",
            "Webhook Integrations",
            "SaaS Snapshots",
            "Funnel Building",
          ],
          sameAs: [
            "https://fhdtech.com",
            "https://www.linkedin.com/in/fahidaliofficial",
            "https://github.com/fahidaliofficial",
            "https://twitter.com/fahidali0",
            "https://www.instagram.com/fahidaliofficial",
            "https://youtube.com/@FHDtech",
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": "https://ghlshowcase.fhdtech.com/#website",
          name: "FHDtech GHL Showcase",
          url: "https://ghlshowcase.fhdtech.com",
          publisher: { "@id": "https://ghlshowcase.fhdtech.com/#organization" },
          inLanguage: "en-US",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://ghlshowcase.fhdtech.com/projects?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
      {
        children: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "xn7onv8w1z");`,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function InitialLoader() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, []);
  if (gone) return null;
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 0.7, duration: 0.4 }}
      className="fixed inset-0 z-[100] grid place-items-center bg-white"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative">
          <span className="absolute -inset-4 animate-ping rounded-full bg-[color:var(--brand)]/20" />
          <img
            src={logoAsset.url}
            alt="FHDtech GHL Showcase"
            className="relative h-20 w-auto md:h-24"
            width={360}
            height={96}
          />
        </div>
        <span className="font-display text-sm font-semibold tracking-[0.25em] text-[color:var(--brand)]">
          FAHID GHL SHOWCASE
        </span>
      </div>
    </motion.div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <QueryClientProvider client={queryClient}>
      <Blobs />
      <InitialLoader />
      <Header />
      <main className="relative z-10 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingContact />
    </QueryClientProvider>
  );
}
