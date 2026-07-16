import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { GlassCard } from "@/components/site/GlassCard";
import { stories } from "@/lib/portfolio-data";

export const Route = createFileRoute("/success-stories/")({
  head: () => ({
    meta: [
      { title: "Success Stories — GoHighLevel Case Studies | FHDTech" },
      {
        name: "description",
        content:
          "Before/after GoHighLevel case studies with real ROI, timelines, and client-verified results.",
      },
      { property: "og:title", content: "Success Stories — FHDTech" },
      { property: "og:url", content: "https://ghlshowcase.fhdtech.com/success-stories" },
    ],
    links: [{ rel: "canonical", href: "https://ghlshowcase.fhdtech.com/success-stories" }],
  }),
  component: SuccessStories,
});

function SuccessStories() {
  return (
    <PageShell
      eyebrow="Case studies"
      title="Real businesses. Real ROI."
      intro="Every story below is a client I've worked with, with the before/after they lived through."
    >
      <div className="space-y-8">
        {stories.map((s, i) => (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.06 }}
          >
            <Link to="/success-stories/$slug" params={{ slug: s.slug }}>
              <GlassCard className="group grid gap-6 p-8 md:grid-cols-3">
                <div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wider text-white/80">
                    {s.industry}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold group-hover:text-gradient">
                    {s.client}
                  </h3>
                  <div className="mt-2 text-xs text-white/60">{s.timeline}</div>
                  <div className="mt-6 flex items-center gap-2 text-sm text-[color:var(--brand-3)]">
                    <TrendingUp className="h-4 w-4" /> ROI {s.roi}
                  </div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50">Before</div>
                  <p className="mt-1 text-sm text-white/80">{s.before}</p>
                  <div className="mt-4 text-xs uppercase tracking-wider text-white/50">After</div>
                  <p className="mt-1 text-sm text-white/80">{s.after}</p>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50">Results</div>
                  <ul className="mt-2 space-y-1.5 text-sm text-white/85">
                    {s.results.map((r) => (
                      <li key={r}>• {r}</li>
                    ))}
                  </ul>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                    Read full case study
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </GlassCard>
            </Link>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
}
