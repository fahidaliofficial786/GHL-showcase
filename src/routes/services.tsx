import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { GlassCard } from "@/components/site/GlassCard";
import { services, technologies } from "@/lib/portfolio-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — GoHighLevel, AI & Automation | FHDTech" },
      {
        name: "description",
        content:
          "GoHighLevel setup, CRM, AI automation, funnels, calendars, pipelines, SaaS snapshots, memberships, integrations and custom development.",
      },
      { property: "og:title", content: "Services — FHDTech" },
      { property: "og:url", content: "https://ghlshowcase.fhdtech.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://ghlshowcase.fhdtech.com/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <PageShell
      eyebrow="Capabilities"
      title="Everything you need in GoHighLevel"
      intro="Setup, automation, AI, integrations and custom development — done at agency quality with SaaS-grade reliability."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = (Icons as any)[s.icon] ?? Icons.Sparkles;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.05 }}
            >
              <GlassCard className="group h-full p-6">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[color:var(--brand)]/30 to-[color:var(--brand-2)]/30 transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold group-hover:text-gradient">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-white/60">{s.desc}</p>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-14">
        <h2 className="font-display text-2xl font-semibold">Integrations</h2>
        <p className="mt-2 text-sm text-white/60">
          Bring your stack — I'll wire it into GoHighLevel cleanly.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {[...technologies, "Twilio", "Mailgun", "Stripe", "Custom API"].map((t) => (
            <span
              key={t}
              className="glass rounded-full px-3.5 py-1.5 text-sm text-white/80 transition-transform hover:scale-105"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <GlassCard strong className="mt-14 p-10 text-center">
        <h2 className="font-display text-3xl font-semibold">
          Not sure what you need?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/70">
          Book a free consultation — I'll audit your GHL setup and hand you a
          concrete automation plan.
        </p>
        <Link
          to="/contact"
          className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-6 py-3 text-sm font-medium text-white"
        >
          Book Free Consultation
        </Link>
      </GlassCard>
    </PageShell>
  );
}
