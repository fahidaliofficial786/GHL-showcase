import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Quote,
  Star,
  ZoomIn,
  X,
  Sparkles,
} from "lucide-react";
import { GlassCard } from "@/components/site/GlassCard";
import { projects, type Project } from "@/lib/portfolio-data";
import { ProjectCard } from "@/components/site/ProjectCard";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Project not found — FHDTech" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { project } = loaderData;
    return {
      meta: [
        { title: `${project.title} — Case Study | FHDTech` },
        { name: "description", content: project.description },
        { property: "og:title", content: project.title },
        { property: "og:description", content: project.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://ghlshowcase.fhdtech.com/projects/${project.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: project.title },
        { name: "twitter:description", content: project.description },
        ...(project.heroImage
          ? [
              { property: "og:image", content: project.heroImage },
              { name: "twitter:image", content: project.heroImage },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: `https://ghlshowcase.fhdtech.com/projects/${project.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: project.title,
            description: project.description,
            image: project.heroImage ? [project.heroImage] : undefined,
            author: { "@type": "Organization", name: "FHDtech", url: "https://ghlshowcase.fhdtech.com" },
            publisher: {
              "@type": "Organization",
              name: "FHDtech",
              url: "https://ghlshowcase.fhdtech.com",
            },
            mainEntityOfPage: `https://ghlshowcase.fhdtech.com/projects/${project.slug}`,
            keywords: (project.tags ?? []).join(", "),
            about: project.industry,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://ghlshowcase.fhdtech.com/" },
              { "@type": "ListItem", position: 2, name: "Projects", item: "https://ghlshowcase.fhdtech.com/projects" },
              { "@type": "ListItem", position: 3, name: project.title, item: `https://ghlshowcase.fhdtech.com/projects/${project.slug}` },
            ],
          }),
        },
      ],
    };
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData() as { project: Project };
  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-32 pb-24">
      <Link
        to="/projects"
        className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/80 hover:bg-white/10"
      >
        <ArrowLeft className="h-4 w-4" /> All projects
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-6"
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-white/10 px-3 py-1 uppercase tracking-wider text-white/80">
            {project.industry}
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 uppercase tracking-wider text-white/80">
            {project.type}
          </span>
          {project.status && (
            <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 uppercase tracking-wider text-emerald-300">
              {project.status}
            </span>
          )}
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/10 px-3 py-1 uppercase tracking-wider text-amber-300">
              <Star className="h-3 w-3 fill-current" /> Featured
            </span>
          )}
        </div>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-6xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-white/70">{project.description}</p>
      </motion.div>

      {/* Hero image */}
      {project.heroImage ? (
        <ImageHero
          src={project.heroImage}
          caption={project.heroCaption ?? project.title}
          cover={project.cover}
          onZoom={() =>
            setLightbox({ src: project.heroImage!, caption: project.heroCaption ?? project.title })
          }
        />
      ) : (
        <GlassCard strong className={`mt-10 h-72 md:h-[420px] bg-gradient-to-br ${project.cover}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="glass rounded-full px-4 py-2 text-xs uppercase tracking-widest text-white/70">
              Project screenshot placeholder
            </span>
          </div>
        </GlassCard>
      )}

      {/* Metric strip */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {project.results.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
          >
            <GlassCard className="p-6 text-center">
              <div className="text-gradient font-display text-3xl font-semibold">
                {r.value}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-wider text-white/60">
                {r.label}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Problem / Solution */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <GlassCard className="p-8">
          <h2 className="font-display text-xl font-semibold">The Challenge</h2>
          <p className="mt-3 text-white/70">{project.problem}</p>
        </GlassCard>
        <GlassCard className="p-8">
          <h2 className="font-display text-xl font-semibold">The Solution</h2>
          <p className="mt-3 text-white/70">{project.solution}</p>
        </GlassCard>
      </div>

      {/* Timeline */}
      {project.timeline && project.timeline.length > 0 && (
        <section className="mt-16">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-[color:var(--brand-2)]">
                Workflow Breakdown
              </div>
              <h2 className="mt-2 font-display text-2xl md:text-3xl font-semibold">
                Step-by-step, exactly how the automation runs
              </h2>
            </div>
            <Sparkles className="hidden h-6 w-6 text-[color:var(--brand-2)] md:block" />
          </div>

          <div className="relative mt-8">
            <div className="absolute left-4 top-0 bottom-0 hidden w-px bg-gradient-to-b from-[color:var(--brand)]/60 via-white/10 to-transparent md:block" />
            <ol className="space-y-4">
              {project.timeline.map((step, i) => (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.05 }}
                  className="relative md:pl-14"
                >
                  <span className="absolute left-0 top-4 hidden h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[color:var(--brand)] to-[color:var(--brand-2)] text-xs font-semibold text-white shadow-lg md:grid">
                    {i + 1}
                  </span>
                  <GlassCard className="p-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-xs font-semibold md:hidden">
                        {i + 1}
                      </span>
                      <h3 className="font-display text-base font-semibold">{step.title}</h3>
                    </div>
                    <p className="mt-2 text-sm text-white/70">{step.description}</p>
                  </GlassCard>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Features & Impact */}
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <GlassCard className="p-8">
          <h2 className="font-display text-xl font-semibold">Automation Features</h2>
          <ul className="mt-4 space-y-2.5">
            {project.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-sm text-white/80">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--brand-3)]" />
                {f}
              </li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard className="p-8">
          <h2 className="font-display text-xl font-semibold">Business Benefits</h2>
          <ul className="mt-4 space-y-2.5">
            {project.impact.map((f) => (
              <li key={f} className="flex gap-2.5 text-sm text-white/80">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--brand-2)]" />
                {f}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      {/* Tech stack */}
      <GlassCard className="mt-6 p-8">
        <h2 className="font-display text-xl font-semibold">Technology Stack</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tools.map((t) => (
            <span key={t} className="glass rounded-full px-3 py-1.5 text-xs">
              {t}
            </span>
          ))}
        </div>
      </GlassCard>


      {/* Testimonial */}
      <GlassCard strong className="mt-16 p-10 text-center">
        <Quote className="mx-auto h-8 w-8 text-[color:var(--brand-2)]" />
        <p className="mx-auto mt-4 max-w-2xl font-display text-xl md:text-2xl">
          "{project.feedback.quote}"
        </p>
        <div className="mt-6 text-sm">
          <div className="font-semibold">{project.feedback.author}</div>
          <div className="text-white/60">{project.feedback.role}</div>
        </div>
      </GlassCard>

      {/* Related */}
      <h2 className="mt-16 font-display text-2xl font-semibold">Related Projects</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {related.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <div className="mt-14 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-6 py-3 text-sm font-medium text-white"
        >
          Want something like this? Let's talk <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          src={lightbox.src}
          caption={lightbox.caption}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

function ImageHero({
  src,
  caption,
  cover,
  onZoom,
}: {
  src: string;
  caption: string;
  cover: string;
  onZoom: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative mt-10"
    >
      <div
        className={`absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br ${cover} blur-3xl opacity-60`}
      />
      <div className="glass-strong group relative overflow-hidden rounded-3xl border border-white/10 p-2 md:p-3">
        <button
          onClick={onZoom}
          className="relative block w-full overflow-hidden rounded-2xl"
          aria-label="Zoom hero image"
        >
          <img
            src={src}
            alt={caption}
            loading="eager"
            className="w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <span className="glass absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] text-white/90 opacity-0 transition-opacity group-hover:opacity-100">
            <ZoomIn className="h-3.5 w-3.5" /> Click to zoom
          </span>
        </button>
        <div className="flex items-center justify-between px-3 py-3 text-xs text-white/60">
          <span>{caption}</span>
          <span className="hidden md:inline">Click image → full-screen lightbox</span>
        </div>
      </div>
    </motion.div>
  );
}

function GalleryTile({
  index,
  cover,
  title,
  caption,
  src,
  onZoom,
}: {
  index: number;
  cover: string;
  title: string;
  caption: string;
  src?: string;
  onZoom?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <div className="glass group overflow-hidden rounded-2xl">
        <button
          type="button"
          onClick={onZoom}
          disabled={!onZoom}
          className={`relative block aspect-[4/3] w-full overflow-hidden ${
            onZoom ? "cursor-zoom-in" : "cursor-default"
          }`}
        >
          {src ? (
            <img
              src={src}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className={`h-full w-full bg-gradient-to-br ${cover}`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15),transparent_60%)]" />
              <div className="absolute inset-0 grid place-items-center text-xs uppercase tracking-widest text-white/70">
                Upload screenshot
              </div>
            </div>
          )}
          {onZoom && (
            <span className="glass absolute right-2 top-2 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] text-white/90 opacity-0 transition-opacity group-hover:opacity-100">
              <ZoomIn className="h-3 w-3" /> Zoom
            </span>
          )}
        </button>
        <div className="p-4">
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-xs text-white/60">{caption}</div>
        </div>
      </div>
    </motion.div>
  );
}

function Lightbox({
  src,
  caption,
  onClose,
}: {
  src: string;
  caption: string;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-black/85 p-4 backdrop-blur-md animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        onClick={onClose}
        className="glass absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-white/90 hover:bg-white/10"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </button>
      <figure onClick={(e) => e.stopPropagation()} className="max-h-[92vh] max-w-[95vw]">
        <img
          src={src}
          alt={caption}
          className="max-h-[85vh] w-auto rounded-2xl border border-white/10 shadow-2xl"
        />
        <figcaption className="mt-3 text-center text-xs text-white/70">{caption}</figcaption>
      </figure>
    </div>
  );
}

function defaultGallery(p: Project) {
  return [1, 2, 3, 4, 5, 6].map((i) => ({
    title: `Screen ${i}`,
    caption: `${p.title} — screenshot placeholder`,
    src: undefined as string | undefined,
  }));
}
