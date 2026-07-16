import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Calendar, ChevronDown } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { GlassCard } from "@/components/site/GlassCard";
import {
  WHATSAPP_URL,
  CALENDLY_URL,
  FORMSPREE_ENDPOINT,
  EMAIL,
  socials,
  socialIconUrl,
} from "@/lib/links";


export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Book a Free GHL Consultation | FHDTech" },
      {
        name: "description",
        content:
          "Book a free 30-minute GoHighLevel consultation. Walk away with a concrete automation plan.",
      },
      { property: "og:title", content: "Contact — FHDTech" },
      { property: "og:url", content: "https://ghlshowcase.fhdtech.com/contact" },
    ],
    links: [{ rel: "canonical", href: "https://ghlshowcase.fhdtech.com/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Contact,
});

const faqs = [
  {
    q: "How fast can you start?",
    a: "Most builds start within 3–5 days of our consultation. Urgent work can start same-week.",
  },
  {
    q: "Do you work with existing GoHighLevel accounts?",
    a: "Yes — I audit your current setup, clean it up, and then layer new automations on top.",
  },
  {
    q: "Can you build custom SaaS snapshots?",
    a: "Absolutely. Snapshots are one of my specialties, including vertical-specific presets.",
  },
  {
    q: "Do you handle Twilio, Mailgun and Stripe setup?",
    a: "Yes, including phone number provisioning, sender domains and Stripe Connect flows.",
  },
];

function Contact() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Let's build your automation stack"
      intro="Fill out the form, drop a WhatsApp, or book time on my calendar. I reply within a business day."
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <GlassCard strong className="p-8 lg:col-span-3">
          <h2 className="font-display text-xl font-semibold">Send a message</h2>
          <ContactForm />
        </GlassCard>

        <div className="space-y-4 lg:col-span-2">
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-sm text-white/60">
              <Calendar className="h-4 w-4 text-[color:var(--brand)]" /> Book a call
            </div>
            <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <iframe
                src={CALENDLY_URL}
                title="Book a 30-min call"
                className="h-[560px] w-full"
                loading="lazy"
              />
            </div>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-xs text-white/60 hover:text-white"
            >
              Open Calendly in new tab →
            </a>
          </GlassCard>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="glass flex items-center gap-3 rounded-2xl p-4 transition-transform hover:scale-[1.02]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/20 text-emerald-300">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-medium">WhatsApp</div>
                <div className="text-xs text-white/60">+92 348 4103239 · fastest response</div>
              </div>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="glass flex items-center gap-3 rounded-2xl p-4 transition-transform hover:scale-[1.02]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[color:var(--brand)]/20 text-[color:var(--brand)]">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-medium">{EMAIL}</div>
                <div className="text-xs text-white/60">Email me directly</div>
              </div>
            </a>
            <div className="glass flex items-center gap-3 rounded-2xl p-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[color:var(--brand-2)]/20 text-[color:var(--brand-2)]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-medium">Remote — worldwide</div>
                <div className="text-xs text-white/60">Serving GMT-8 → GMT+8</div>
              </div>
            </div>

            <GlassCard className="p-4">
              <div className="text-xs uppercase tracking-wider text-white/60">
                Find me elsewhere
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="glass grid h-10 w-10 place-items-center rounded-xl transition-transform hover:scale-110"
                  >
                    <img
                      src={socialIconUrl(s.slug, s.color)}
                      alt=""
                      className="h-4 w-4"
                      loading="lazy"
                    />
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-center font-display text-3xl font-semibold">
          Frequently asked
        </h2>
        <div className="mx-auto mt-8 max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <FaqItem key={i} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </PageShell>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" />
        <Field label="Email" name="email" type="email" />
      </div>
      <Field label="Company" name="company" />
      <div>
        <label className="text-xs uppercase tracking-wider text-white/60">
          What do you need help with?
        </label>
        <select
          name="topic"
          className="glass mt-1.5 w-full rounded-2xl border-0 bg-white/5 px-4 py-3 text-sm outline-none"
        >
          {[
            "GHL Setup", "CRM & Pipelines", "Automation", "AI Systems",
            "Funnels", "Snapshots / SaaS", "Custom Development", "Other",
          ].map((o) => (
            <option key={o} className="bg-background">{o}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-xs uppercase tracking-wider text-white/60">Message</label>
        <textarea
          name="message"
          required
          rows={5}
          className="glass mt-1.5 w-full rounded-2xl border-0 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40"
          placeholder="Tell me about your business and what you'd like to automate…"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-[color:var(--brand)]/30 transition-transform hover:scale-[1.03] disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sent" && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-4 text-sm text-emerald-300"
        >
          Thanks — I'll reply within one business day.
        </motion.div>
      )}
      {status === "error" && (
        <div className="glass rounded-2xl p-4 text-sm text-red-300">
          Something went wrong. Please email {EMAIL} directly.
        </div>
      )}
    </form>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-wider text-white/60">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="glass mt-1.5 w-full rounded-2xl border-0 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40"
      />
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <GlassCard className="overflow-hidden p-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between p-5 text-left"
      >
        <span className="font-medium">{q}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="border-t border-white/10 px-5 py-4 text-sm text-white/70"
        >
          {a}
        </motion.div>
      )}
    </GlassCard>
  );
}
