import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Zap,
  BrainCircuit,
  Workflow,
  Users,
  Star,
  CheckCircle2,
} from "lucide-react";
import { GlassCard } from "@/components/site/GlassCard";
import { AnimatedCounter } from "@/components/site/AnimatedCounter";
import { Particles } from "@/components/site/Blobs";
import { projects, stats, technologies, services } from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FHDtech GHL Showcase — GoHighLevel Projects Showcase" },
      {
        name: "description",
        content:
          "A showcase of real GoHighLevel projects: CRMs, funnels, AI automations, calendars, forms, pipelines and SaaS snapshots with measurable client results.",
      },
      { property: "og:title", content: "FHDtech GHL Showcase — GoHighLevel Projects Showcase" },
      {
        property: "og:description",
        content:
          "Explore live GoHighLevel builds, AI workflows and SaaS snapshots with real client results.",
      },
      { property: "og:url", content: "https://ghlshowcase.fhdtech.com/" },
    ],
    links: [{ rel: "canonical", href: "https://ghlshowcase.fhdtech.com/" }],
  }),
  component: Home,
});

const featuredProjects = projects.slice(0, 3);

function Home() {
  return (
    <div className="pb-24">
      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-4 pt-32 md:pt-40">
        <Particles count={30} />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium uppercase tracking-widest text-white/80">
              <Sparkles className="h-3 w-3 text-[color:var(--brand-2)]" />
              GoHighLevel · AI · Automation
            </span>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] md:text-7xl">
              GoHighLevel <br />
              <span className="text-gradient">Projects</span> Showcase
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/70">
              A showcase of real GoHighLevel projects — CRMs, funnels, AI-powered
              automations, calendars, forms, pipelines and SaaS snapshots — built
              for agencies, realtors, clinics, contractors, coaches and SaaS teams
              that want to scale without more headcount.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-[color:var(--brand)]/30 transition-transform hover:scale-[1.03]"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
              >
                Book Consultation
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4 text-xs text-white/60">
              <div className="flex -space-x-2">
                {[
                  "from-violet-400 to-fuchsia-500",
                  "from-cyan-400 to-sky-500",
                  "from-emerald-400 to-teal-500",
                  "from-amber-400 to-orange-500",
                ].map((g, i) => (
                  <span
                    key={i}
                    className={`h-7 w-7 rounded-full border-2 border-background bg-gradient-to-br ${g}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1.5">Trusted by 140+ businesses worldwide</span>
              </div>
            </div>
          </motion.div>

          {/* Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-[color:var(--brand)]/20 via-transparent to-[color:var(--brand-2)]/20 blur-2xl" />
            <GlassCard strong className="animate-float p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-white/50">
                  ghl · pipeline
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { l: "New", v: 24 },
                  { l: "Booked", v: 12 },
                  { l: "Won", v: 8 },
                ].map((c) => (
                  <div key={c.l} className="glass rounded-2xl p-3">
                    <div className="text-[10px] uppercase text-white/50">{c.l}</div>
                    <div className="mt-1 font-display text-2xl font-semibold">
                      <AnimatedCounter value={c.v} />
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)]"
                        style={{ width: `${40 + c.v * 2}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                {[
                  { name: "Marcus V.", stage: "Booked", tag: "AI reply" },
                  { name: "Priya S.", stage: "Nurture", tag: "Follow-up" },
                  { name: "Ray K.", stage: "Won", tag: "Deposit" },
                  { name: "Elena M.", stage: "Discovery", tag: "Calendar" },
                ].map((r, i) => (
                  <motion.div
                    key={r.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="glass flex items-center justify-between rounded-xl px-3 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[color:var(--brand)] to-[color:var(--brand-2)] text-[10px] font-semibold">
                        {r.name[0]}
                      </span>
                      <span className="font-medium">{r.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/70">
                        {r.tag}
                      </span>
                      <span className="text-white/60">{r.stage}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto mt-24 max-w-7xl px-4">
        <GlassCard strong className="grid gap-6 p-8 md:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl font-semibold text-gradient md:text-4xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-white/60">
                {s.label}
              </div>
            </div>
          ))}
        </GlassCard>
      </section>

      {/* SERVICES */}
      <section className="mx-auto mt-28 max-w-7xl px-4">
        <SectionHeading
          eyebrow="What I build"
          title={
            <>
              Full-stack <span className="text-gradient">GoHighLevel</span> systems
            </>
          }
          intro="From first-touch AI replies to complete SaaS snapshots — every layer of a modern GHL business."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Zap, t: "Automations", d: "SMS, email, voice, AI — triggered on any GHL event." },
            { i: BrainCircuit, t: "AI Systems", d: "OpenAI + Claude embedded in your workflows." },
            { i: Workflow, t: "Pipelines & Funnels", d: "Stage-based revenue systems that print money." },
            { i: Users, t: "CRM & SaaS", d: "Snapshots you can resell or scale in-house." },
          ].map((f, i) => (
            <motion.div
              key={f.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08 }}
            >
              <GlassCard className="group h-full p-6">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[color:var(--brand)]/30 to-[color:var(--brand-2)]/30 text-white transition-transform group-hover:scale-110">
                  <f.i className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.t}</h3>
                <p className="mt-1 text-sm text-white/60">{f.d}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link
            to="/services"
            className="glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm hover:bg-white/10"
          >
            See all {services.length} services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto mt-28 max-w-7xl px-4">
        <SectionHeading
          eyebrow="Recent work"
          title={
            <>
              Featured <span className="text-gradient">projects</span>
            </>
          }
          intro="Real GHL builds with measurable ROI — full case studies inside."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-6 py-3 text-sm font-medium text-white"
          >
            All projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto mt-28 max-w-7xl px-4">
        <SectionHeading
          eyebrow="Client wins"
          title={
            <>
              Loved by <span className="text-gradient">teams that scale</span>
            </>
          }
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <GlassCard className="h-full p-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-3 text-sm text-white/80">"{p.feedback.quote}"</p>
                <div className="mt-4 text-xs">
                  <div className="font-semibold text-white">{p.feedback.author}</div>
                  <div className="text-white/60">{p.feedback.role}</div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TECH */}
      <section className="mx-auto mt-28 max-w-7xl px-4">
        <SectionHeading
          eyebrow="Stack"
          title={
            <>
              Built with the <span className="text-gradient">best tools</span>
            </>
          }
        />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {technologies.map((t) => (
            <span
              key={t}
              className="glass rounded-full px-4 py-2 text-sm text-white/80 transition-transform hover:scale-105"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-28 max-w-6xl px-4">
        <GlassCard strong className="shine relative overflow-hidden p-10 text-center md:p-14">
          <div className="absolute -inset-32 -z-10 bg-gradient-to-br from-[color:var(--brand)]/25 via-transparent to-[color:var(--brand-2)]/25 blur-3xl" />
          <h2 className="font-display text-3xl font-semibold md:text-5xl">
            Ready to <span className="text-gradient">automate your business</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Book a free 30-minute consultation. Walk away with a concrete GoHighLevel
            automation plan — even if we never work together.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-6 py-3 text-sm font-medium text-white"
            >
              Book Free Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/projects"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
            >
              Browse case studies
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-white/60">
            {["No sales pitch", "Actionable plan", "Free forever"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[color:var(--brand-3)]" />
                {t}
              </span>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium uppercase tracking-widest text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--brand-2)]" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-white/70">{intro}</p>}
    </div>
  );
}

export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="block h-full"
    >
      <GlassCard className="group h-full p-0">
        <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${project.cover}`}>
          {project.heroImage ? (
            <img
              src={project.heroImage}
              alt={project.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-black/50 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/90 backdrop-blur">
              {project.industry}
            </span>
            <span className="rounded-full bg-black/50 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/90 backdrop-blur">
              {project.type}
            </span>
          </div>
          {project.featured && (
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-100 backdrop-blur">
              <Star className="h-3 w-3 fill-current" /> Featured
            </span>
          )}
        </div>
        <div className="p-6">
          <h3 className="font-display text-lg font-semibold group-hover:text-gradient">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-white/70">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white/70"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/90">
            View Case Study
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </GlassCard>
    </Link>
  );
}

