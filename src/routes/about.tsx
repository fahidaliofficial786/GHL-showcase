import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, Calendar, Sparkles } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { GlassCard } from "@/components/site/GlassCard";
import { technologies } from "@/lib/portfolio-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — FHDTech | GoHighLevel Specialist" },
      {
        name: "description",
        content:
          "GoHighLevel specialist building CRMs, AI automations and SaaS snapshots for agencies and businesses worldwide.",
      },
      { property: "og:title", content: "About — FHDTech" },
      { property: "og:url", content: "https://ghlshowcase.fhdtech.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://ghlshowcase.fhdtech.com/about" }],
  }),
  component: About,
});

const timeline = [
  { year: "2019", title: "Started in web + funnels", desc: "Built landing pages and email funnels for local businesses." },
  { year: "2021", title: "GoHighLevel specialist", desc: "Went all-in on GHL — CRMs, pipelines, and automations." },
  { year: "2023", title: "AI + SaaS", desc: "Started shipping AI-powered workflows and resellable SaaS snapshots." },
  { year: "2025", title: "FHDTech portfolio", desc: "148+ builds and 612+ automations shipped to date." },
];

const skills = [
  "GHL Workflow Design", "Pipeline Architecture", "AI Prompt Engineering",
  "SaaS Snapshot Development", "Twilio / Mailgun / Stripe", "Zapier & Make",
  "API & Webhooks", "Custom Development", "SEO & Conversion",
];

const certs = ["GoHighLevel Certified", "Stripe Partner", "OpenAI API", "Twilio Fundamentals"];

function About() {
  return (
    <PageShell
      eyebrow="About"
      title="Hi, I'm the builder behind FHDTech"
      intro="I've spent the last five years turning GoHighLevel into a revenue engine for agencies, realtors, clinics, contractors, coaches and SaaS teams."
    >
      <div className="grid gap-6 md:grid-cols-3">
        <GlassCard strong className="p-8 md:col-span-2">
          <h2 className="font-display text-xl font-semibold">Bio</h2>
          <p className="mt-3 text-white/75">
            I build systems, not screenshots. Every project starts with the revenue
            math — where leads leak, where time gets burned, and where AI can quietly
            replace a full-time task. Then I engineer the GoHighLevel setup around
            that. Clean pipelines, smart workflows, resilient integrations. No
            fluff, no dashboards for the sake of dashboards.
          </p>
          <p className="mt-3 text-white/75">
            My clients come from Upwork, referrals and repeat work. Most stay for
            years because their system keeps compounding — new automations, new
            snapshots, new AI capabilities.
          </p>
        </GlassCard>
        <GlassCard className="p-8">
          <div className="flex items-center gap-2 text-sm text-white/60">
            <Sparkles className="h-4 w-4 text-[color:var(--brand-2)]" /> Focus
          </div>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            <li>• GoHighLevel & AI</li>
            <li>• Revenue automation</li>
            <li>• SaaS snapshots</li>
            <li>• Custom integrations</li>
          </ul>
        </GlassCard>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <GlassCard className="p-8">
          <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
            <Calendar className="h-5 w-5 text-[color:var(--brand)]" /> Timeline
          </h2>
          <ol className="mt-5 space-y-5 border-l border-white/10 pl-5">
            {timeline.map((t, i) => (
              <motion.li
                key={t.year}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative"
              >
                <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-[color:var(--brand)] to-[color:var(--brand-2)] shadow-lg" />
                <div className="text-xs uppercase tracking-widest text-white/50">{t.year}</div>
                <div className="mt-0.5 font-medium">{t.title}</div>
                <div className="text-sm text-white/60">{t.desc}</div>
              </motion.li>
            ))}
          </ol>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard className="p-8">
            <h2 className="font-display text-xl font-semibold">Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="glass rounded-full px-3 py-1.5 text-xs">
                  {s}
                </span>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-8">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
              <Award className="h-5 w-5 text-[color:var(--brand-3)]" /> Certificates
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {certs.map((c) => (
                <li key={c} className="glass rounded-xl px-3 py-2 text-sm">
                  {c}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>

      <GlassCard className="mt-10 p-8">
        <h2 className="font-display text-xl font-semibold">Tools I use every day</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {technologies.map((t) => (
            <span key={t} className="glass rounded-full px-3 py-1.5 text-sm">
              {t}
            </span>
          ))}
        </div>
      </GlassCard>
    </PageShell>
  );
}
