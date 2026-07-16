import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Zap, Clock, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { GlassCard } from "@/components/site/GlassCard";
import { ProjectCard } from "@/components/site/ProjectCard";
import { projects, automations } from "@/lib/portfolio-data";

const filters = [
  "All", "CRM", "Automation", "Funnels", "AI", "Pipelines", "Calendars", "Forms", "SaaS", "Snapshots",
] as const;

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects & Automations — GoHighLevel Portfolio | FHDTech" },
      {
        name: "description",
        content:
          "Real GoHighLevel projects and automation workflows: CRMs, funnels, AI, pipelines, calendars, forms, SaaS snapshots and reusable automations.",
      },
      { property: "og:title", content: "Projects & Automations — FHDTech" },
      { property: "og:url", content: "https://ghlshowcase.fhdtech.com/projects" },
    ],
    links: [{ rel: "canonical", href: "https://ghlshowcase.fhdtech.com/projects" }],
  }),
  component: Projects,
});

function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <PageShell
      eyebrow="Portfolio"
      title="Projects & Automations"
      intro="Every project and workflow below is a real GoHighLevel build with measurable results. Filter by category or open one for the full breakdown."
    >
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`glass rounded-full px-4 py-2 text-sm transition-all ${
              active === f
                ? "bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] text-white shadow-lg"
                : "text-white/70 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, i) => (
          <motion.div
            key={p.slug}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="glass mx-auto max-w-md rounded-3xl p-10 text-center text-white/70">
          No projects in this category yet — more coming soon.
        </div>
      )}

      {/* Automations Library */}
      <section className="mt-24">
        <div className="text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium uppercase tracking-widest text-white/80">
            <Zap className="h-3 w-3 text-[color:var(--brand-2)]" />
            Automation Library
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">
            Reusable <span className="text-gradient">GoHighLevel workflows</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">
            Battle-tested automations I've built across dozens of businesses — trigger, actions, conditions and time saved.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {automations.map((a, i) => {
            const linked = projects.find(
              (p) => p.slug === a.slug || p.slug.includes(a.slug) || a.slug.includes(p.slug.split("-").slice(0, 3).join("-")),
            );
            const CardInner = (
              <GlassCard className="group h-full p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/70">
                      {a.category}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold">{a.name}</h3>
                  </div>
                  <span className="glass inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] text-white/80">
                    <Clock className="h-3 w-3" /> {a.timeSaved}
                  </span>
                </div>
                <p className="mt-3 text-sm text-white/70">{a.problem}</p>
                <div className="mt-4 space-y-1.5 text-xs text-white/60">
                  <div>
                    <span className="text-white/40">Trigger · </span>
                    {a.trigger}
                  </div>
                  <div>
                    <span className="text-white/40">Stack · </span>
                    {a.integrations.join(", ")}
                  </div>
                </div>
                {linked && (
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm text-[color:var(--brand-2)] group-hover:translate-x-0.5 transition-transform">
                    View full case study <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </GlassCard>
            );
            return (
              <motion.div
                key={a.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                {linked ? (
                  <Link to="/projects/$slug" params={{ slug: linked.slug }} className="block h-full">
                    {CardInner}
                  </Link>
                ) : (
                  CardInner
                )}
              </motion.div>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
