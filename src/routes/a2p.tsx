import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Globe,
  MessageSquare,
  FileText,
  UserCheck,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { GlassCard } from "@/components/site/GlassCard";
import a2pFunnelAsset from "@/assets/a2p-funnel-steps.png.asset.json";
import a2pApprovedAsset from "@/assets/a2p-approved.png.asset.json";

export const Route = createFileRoute("/a2p")({
  head: () => ({
    meta: [
      { title: "A2P 10DLC Verification — 3 Approval Methods for GoHighLevel | FHDTech" },
      {
        name: "description",
        content:
          "Complete A2P 10DLC verification guide for GoHighLevel: 3 proven methods (subdomain + chat widget + policy pages, existing website, sole proprietor) with step-by-step instructions.",
      },
      { property: "og:title", content: "A2P 10DLC Verification — 3 Methods | FHDTech" },
      { property: "og:description", content: "Get your GoHighLevel A2P registration approved fast — 3 proven methods with exact steps." },
      { property: "og:url", content: "https://ghlshowcase.fhdtech.com/a2p" },
    ],
    links: [{ rel: "canonical", href: "https://ghlshowcase.fhdtech.com/a2p" }],
  }),
  component: A2PPage,
});

function A2PPage() {
  return (
    <PageShell
      eyebrow="A2P 10DLC"
      title="A2P Verification — 3 Approval Methods"
      intro="Every GoHighLevel sub-account sending SMS in the US must complete A2P 10DLC registration. Here are the 3 real-world methods I use to get brands and campaigns approved — with exact steps."
    >
      {/* Why A2P */}
      <GlassCard strong className="p-8">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[color:var(--brand)]/30 to-[color:var(--brand-2)]/30">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-semibold">What is A2P 10DLC?</h2>
            <p className="mt-2 text-white/70">
              A2P 10DLC (Application-to-Person, 10-Digit Long Code) is the US carrier system for registering
              business SMS traffic. Every message that leaves GoHighLevel is checked against your registered
              Brand + Campaign. Get approved and messages deliver instantly; get rejected and your account
              is throttled or blocked.
            </p>
            <p className="mt-3 text-white/70">
              Approval requires two things carriers can verify: a <strong className="text-white">visible business identity</strong>{" "}
              (website, brand, contact info) and <strong className="text-white">proof of consent</strong> (privacy policy,
              terms, and an opt-in mechanism). The 3 methods below map to different client situations.
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Real-world proof: funnel build + approval */}
      <div className="mt-14">
        <div className="text-center">
          <div className="text-xs uppercase tracking-widest text-[color:var(--brand-2)]">
            Real submissions, real approvals
          </div>
          <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
            What a <span className="text-gradient">passing A2P setup</span> actually looks like
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">
            Two screenshots from a live client build (Blue Path Realty): the compliant funnel I put together
            for the A2P Optin, and the final Brand + Campaign approval inside GoHighLevel.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <GlassCard className="overflow-hidden p-0">
            <div className="border-b border-white/10 bg-black/30 p-5">
              <div className="text-[11px] uppercase tracking-wider text-[color:var(--brand-3)]">
                Step 1 — Build the compliant funnel
              </div>
              <h3 className="mt-1 font-display text-lg font-semibold">A2P Optin Funnel — 5 required pages</h3>
            </div>
            <div className="bg-black/20 p-4">
              <img
                src={a2pFunnelAsset.url}
                alt="GoHighLevel funnel steps for A2P Optin: Home, About, Contact, Privacy, Terms"
                className="w-full rounded-xl border border-white/10"
                loading="lazy"
              />
            </div>
            <div className="space-y-3 p-6 text-sm text-white/75">
              <p>
                This is the exact funnel I built on the client's subdomain{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-white/90">go.bluepathrealty.com</code>.
                A2P reviewers open the domain and expect to see a real business plus every compliance page — so
                the funnel has 5 steps, each linked in the footer:
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[color:var(--brand-2)]" /> Home — business name, logo, services, contact info</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[color:var(--brand-2)]" /> About — who the business is (builds trust)</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[color:var(--brand-2)]" /> Contact — form + chat widget with SMS consent line</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[color:var(--brand-2)]" /> Privacy — SMS-specific data & no-share clause</li>
                <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[color:var(--brand-2)]" /> Terms — SMS terms: STOP, HELP, frequency, rates</li>
              </ul>
              <p className="text-white/60">
                Without any of these pages, the campaign is rejected instantly. With all five live on an SSL
                subdomain, approval is almost always cleared on the first submission.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="overflow-hidden p-0">
            <div className="border-b border-white/10 bg-black/30 p-5">
              <div className="text-[11px] uppercase tracking-wider text-emerald-300">
                Step 2 — Submit and get approved
              </div>
              <h3 className="mt-1 font-display text-lg font-semibold">A2P Messaging — Brand & Campaign Approved</h3>
            </div>
            <div className="bg-black/20 p-4">
              <img
                src={a2pApprovedAsset.url}
                alt="GoHighLevel A2P Messaging (SMS) card showing Brand status Approved and Campaign status Approved"
                className="w-full rounded-xl border border-white/10"
                loading="lazy"
              />
            </div>
            <div className="space-y-3 p-6 text-sm text-white/75">
              <p>
                This is the outcome inside GoHighLevel → Phone Numbers → Trust Center after submitting the
                registration with the funnel above. Both statuses matter:
              </p>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span>
                    <strong className="text-white">Brand status: Approved</strong> — the legal business (name + EIN or Sole Prop identity) is verified by The Campaign Registry.
                  </span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span>
                    <strong className="text-white">Campaign status: Approved</strong> — the use case, sample messages and opt-in proof are cleared by US carriers.
                  </span>
                </li>
              </ul>
              <p className="text-white/60">
                Only when both are green does GoHighLevel actually deliver SMS through US carriers at full
                throughput. Anything less (Pending, Failed, one green + one grey) means messages are throttled
                or blocked — and every A2P setup I ship targets exactly this two-green result.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Methods overview */}
      <div className="mt-14">
        <div className="text-center">
          <div className="text-xs uppercase tracking-widest text-[color:var(--brand-2)]">
            Choose your path
          </div>
          <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
            The <span className="text-gradient">3 methods</span> that actually get approved
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              n: 1,
              icon: Globe,
              title: "Subdomain + Chat Widget",
              tag: "Best for agencies & clients with no real website",
              time: "1–2 hours setup",
              use: "Most common — you build a mini brand-site on a subdomain of your agency domain.",
            },
            {
              n: 2,
              icon: FileText,
              title: "Existing Business Website",
              tag: "Best for established businesses",
              time: "30–60 minutes setup",
              use: "Client already has a real website — you just add compliant policy pages and opt-in proof.",
            },
            {
              n: 3,
              icon: UserCheck,
              title: "Sole Proprietor Registration",
              tag: "Best for solo operators & low volume",
              time: "15–30 minutes setup",
              use: "No website, low sending volume — register the individual under a light-touch brand.",
            },
          ].map((m, i) => (
            <motion.a
              key={m.n}
              href={`#method-${m.n}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="block"
            >
              <GlassCard className="group h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[color:var(--brand)]/30 to-[color:var(--brand-2)]/30 text-white transition-transform group-hover:scale-110">
                    <m.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-4xl font-semibold text-white/10">0{m.n}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{m.title}</h3>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-[color:var(--brand-3)]">
                  {m.tag}
                </div>
                <p className="mt-3 text-sm text-white/70">{m.use}</p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-white/60">
                  <Sparkles className="h-3 w-3" /> {m.time}
                </div>
              </GlassCard>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Method 1 */}
      <MethodSection
        id="method-1"
        n={1}
        icon={Globe}
        title="Subdomain + Chat Widget + Policy Pages"
        subtitle="The go-to method — build a compliant brand-site on a subdomain (like go.nextstepre.com or go.bluepathrealty.com)."
        why="Carriers need a real, live URL that proves the business exists and describes what SMS it will send. When a client has no website (or an old one), the fastest, cleanest approval path is a purpose-built subdomain of your agency domain, hosted inside GoHighLevel itself."
        examples={[
          { url: "https://go.nextstepre.com/", label: "Real estate example" },
          { url: "https://go.bluepathrealty.com/", label: "Real estate example" },
        ]}
        steps={[
          {
            title: "Pick a subdomain",
            body:
              "Use a short subdomain on your agency domain — go.clientname.com, hi.clientname.com, or app.clientname.com. Keep it professional; carriers reject anything that looks disposable.",
          },
          {
            title: "Point DNS to GoHighLevel",
            body:
              "In your DNS provider (Cloudflare, GoDaddy, Namecheap), create a CNAME record for the subdomain pointing to funnels.msgsndr.com (or the domain GHL shows in Sites → Domains). Wait for propagation.",
          },
          {
            title: "Attach the domain inside GHL",
            body:
              "GHL sub-account → Sites → Domains → Add Domain → paste the subdomain. GHL auto-issues an SSL certificate. Once green, the domain is live.",
          },
          {
            title: "Build the home / landing page",
            body:
              "Create a Funnel with one page and set it as the domain's root. Include: business name, real logo, what the business does, physical address, contact email, contact phone, and a hero image. This is what the carrier reviewer sees first.",
          },
          {
            title: "Add the Chat Widget as the opt-in mechanism",
            body:
              "GHL → Sites → Chat Widget → create a widget with an SMS opt-in checkbox. Add the widget's script tag to the funnel page. The widget must clearly show 'By submitting, you agree to receive SMS from [Business]. Msg & data rates may apply. Reply STOP to unsubscribe.'",
          },
          {
            title: "Publish the required policy pages",
            body:
              "Create 3 additional pages on the same domain and link them in the footer:",
            bullets: [
              "/privacy — privacy policy that explicitly states phone numbers collected via forms/chat are used to send SMS and are never sold or shared with third parties for marketing.",
              "/terms — terms of service covering acceptable use.",
              "/sms — dedicated SMS terms page: message frequency, opt-in method, opt-out (STOP), help (HELP), and 'Msg & data rates may apply'.",
            ],
          },
          {
            title: "Fill out A2P registration in GHL",
            body:
              "Settings → Phone Numbers → Trust Center → Start. Brand = legal business name + EIN (or Sole Prop if no EIN). Website URL = your new subdomain. Campaign use case = Customer Care or Marketing. Sample messages must match what the chat widget promises.",
          },
          {
            title: "Submit and wait 1–5 business days",
            body:
              "Brand approval is usually instant. Campaign approval takes 1–5 days. If rejected, 90% of the time it's because the policy pages are missing SMS-specific language or the opt-in isn't visible on the homepage — fix and resubmit.",
          },
        ]}
        checklist={[
          "Subdomain resolves with a valid SSL certificate",
          "Homepage shows business name, address, phone, email",
          "Chat widget is visible and has an SMS consent line",
          "Privacy, Terms and SMS policy pages linked in the footer",
          "Sample messages in A2P match what the widget promises",
        ]}
      />

      {/* Method 2 */}
      <MethodSection
        id="method-2"
        n={2}
        icon={FileText}
        title="Existing Business Website"
        subtitle="Client already has a real website — you just need to make it A2P-compliant."
        why="If the client already has a legitimate site with real traffic, don't rebuild it — retrofit it. This is faster and carriers prefer seeing an established domain with organic history."
        steps={[
          {
            title: "Audit the current site",
            body:
              "Check the client's existing site for: physical address, contact info, working forms, and any current privacy/terms pages. Note what's missing.",
          },
          {
            title: "Add or update the Privacy Policy",
            body:
              "The privacy page must include: what info is collected (name, email, phone), how it's used, an explicit line that phone numbers are used to send SMS, that data is NOT shared with third parties for marketing, and a way to request deletion.",
          },
          {
            title: "Add a dedicated SMS Terms page",
            body:
              "Add /sms-terms (or add an SMS section inside Terms) covering: opt-in method used, message types, message frequency ('recurring messages'), STOP to opt out, HELP for help, and 'Msg & data rates may apply'.",
          },
          {
            title: "Confirm an opt-in form exists",
            body:
              "Every A2P registration must show HOW consent is collected. Point the reviewer to an existing contact form, booking form, or chat widget on the site — and make sure that form has a visible SMS-consent checkbox or disclosure right next to the phone field.",
          },
          {
            title: "Link the policy pages in the footer",
            body:
              "Reviewers scan the footer first. Privacy, Terms, and SMS Terms must be linked sitewide, not buried inside another page.",
          },
          {
            title: "Register the Brand and Campaign in GHL",
            body:
              "Settings → Phone Numbers → Trust Center. Use the client's legal name and EIN, the existing website URL, and paste the opt-in form URL as the 'How do end-users opt in?' proof.",
          },
          {
            title: "Provide 2–5 sample messages",
            body:
              "Samples must reflect the campaign use case. Include the business name and STOP instructions in at least one sample. Example: 'Hi {{first_name}}, this is Sarah from ACME Dental confirming your appointment on Fri 3pm. Reply STOP to opt out.'",
          },
        ]}
        checklist={[
          "Business name, address, phone visible on the site",
          "Privacy policy explicitly mentions SMS use of phone numbers",
          "SMS Terms page live with STOP/HELP/frequency wording",
          "Opt-in form URL provided in the A2P registration",
          "Sample messages contain the brand name + opt-out",
        ]}
      />

      {/* Method 3 */}
      <MethodSection
        id="method-3"
        n={3}
        icon={UserCheck}
        title="Sole Proprietor Registration"
        subtitle="For individuals with no EIN and low sending volume."
        why="If the client is a solo operator (agent, coach, consultant) with no registered business or EIN — and they'll send fewer than ~3,000 messages/day — Sole Proprietor is the fastest, cheapest path. No website is strictly required, but a simple landing page dramatically improves approval odds."
        steps={[
          {
            title: "Confirm eligibility",
            body:
              "Sole Prop is for US-based individuals sending low volume. If the client has an EIN, register as a Standard Brand instead — you'll get higher throughput and better trust score.",
          },
          {
            title: "Gather personal info",
            body:
              "You need: legal first + last name, personal address, personal mobile number (used for identity verification), and personal email. This info is sent to TCR (The Campaign Registry) — it is NOT public.",
          },
          {
            title: "Verify the personal mobile via OTP",
            body:
              "During registration, the individual receives an OTP text on their personal mobile. This is the identity check that replaces EIN verification.",
          },
          {
            title: "(Optional but recommended) Publish a simple 1-page site",
            body:
              "Even Sole Prop registrations approve faster with a live URL. Spin up a single-page subdomain (see Method 1) with the person's name, what they do, contact info, and a mini privacy + SMS policy section on the same page.",
          },
          {
            title: "Register the Campaign",
            body:
              "Use case = Low Volume Mixed or Customer Care. Description must explain who the person is, what SMS they'll send, and how recipients opted in (e.g., 'via my Calendly booking form which has an SMS-consent checkbox').",
          },
          {
            title: "Provide opt-in proof + samples",
            body:
              "Paste the URL of your booking form / opt-in form. Provide 2–3 sample messages that include your name and STOP instructions.",
          },
          {
            title: "Wait for approval",
            body:
              "Sole Prop approvals are usually faster (1–3 business days). Rejection reasons are almost always: sample messages don't include opt-out, or the opt-in URL doesn't show a visible consent checkbox.",
          },
        ]}
        checklist={[
          "Legal name + personal address + personal mobile ready",
          "Mobile OTP verified during registration",
          "Opt-in mechanism URL provided (booking form, chat widget)",
          "Samples include personal/business name and STOP",
          "Volume stays under Sole Prop throughput limits",
        ]}
      />

      {/* Common rejection reasons */}
      <div className="mt-20">
        <div className="text-center">
          <div className="text-xs uppercase tracking-widest text-amber-300">Avoid rejection</div>
          <h2 className="mt-2 font-display text-2xl md:text-3xl font-semibold">
            The 6 things that get A2P registrations rejected
          </h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            "Privacy policy doesn't mention SMS specifically.",
            "No visible opt-in / consent checkbox next to the phone field.",
            "Sample messages don't include the brand name or STOP instructions.",
            "Website doesn't load, has no SSL, or is a generic template with placeholder text.",
            "Business address/phone missing from the site.",
            "Campaign use case doesn't match the sample messages.",
          ].map((r) => (
            <GlassCard key={r} className="flex gap-3 p-5">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-300" />
              <p className="text-sm text-white/80">{r}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* CTA */}
      <GlassCard strong className="mt-20 p-10 text-center md:p-14">
        <MessageSquare className="mx-auto h-8 w-8 text-[color:var(--brand-2)]" />
        <h2 className="mt-4 font-display text-2xl md:text-4xl font-semibold">
          Need me to <span className="text-gradient">handle A2P for you</span>?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-white/70">
          I've submitted 100+ A2P registrations across all 3 methods. I'll pick the fastest path for your
          client, build the site + policy pages, and get you approved.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-6 py-3 text-sm font-medium text-white"
        >
          Get A2P Approved <ArrowRight className="h-4 w-4" />
        </Link>
      </GlassCard>
    </PageShell>
  );
}

function MethodSection({
  id,
  n,
  icon: Icon,
  title,
  subtitle,
  why,
  examples,
  steps,
  checklist,
}: {
  id: string;
  n: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  why: string;
  examples?: { url: string; label: string }[];
  steps: { title: string; body: string; bullets?: string[] }[];
  checklist: string[];
}) {
  return (
    <section id={id} className="mt-24 scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[color:var(--brand)] to-[color:var(--brand-2)] font-display text-sm font-semibold">
            {n}
          </span>
          <span className="text-xs uppercase tracking-widest text-[color:var(--brand-2)]">
            Method 0{n}
          </span>
        </div>
        <h2 className="mt-3 flex items-center gap-3 font-display text-3xl font-semibold md:text-4xl">
          <Icon className="h-7 w-7 text-white/70" /> {title}
        </h2>
        <p className="mt-2 max-w-3xl text-white/70">{subtitle}</p>
      </motion.div>

      <GlassCard className="mt-6 p-6 md:p-8">
        <h3 className="font-display text-lg font-semibold">Why this method works</h3>
        <p className="mt-2 text-sm text-white/70">{why}</p>
        {examples && examples.length > 0 && (
          <div className="mt-5">
            <div className="text-[11px] uppercase tracking-widest text-white/50">Live examples</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {examples.map((e) => (
                <a
                  key={e.url}
                  href={e.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/80 hover:bg-white/10"
                >
                  {e.url} <ArrowRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        )}
      </GlassCard>

      {/* Steps */}
      <div className="relative mt-8">
        <div className="absolute left-4 top-0 bottom-0 hidden w-px bg-gradient-to-b from-[color:var(--brand)]/60 via-white/10 to-transparent md:block" />
        <ol className="space-y-4">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.04 }}
              className="relative md:pl-14"
            >
              <span className="absolute left-0 top-5 hidden h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[color:var(--brand)] to-[color:var(--brand-2)] text-xs font-semibold text-white shadow-lg md:grid">
                {i + 1}
              </span>
              <GlassCard className="p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-xs font-semibold md:hidden">
                    {i + 1}
                  </span>
                  <h4 className="font-display text-base font-semibold">{s.title}</h4>
                </div>
                <p className="mt-2 text-sm text-white/70">{s.body}</p>
                {s.bullets && (
                  <ul className="mt-3 space-y-1.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-xs text-white/70">
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[color:var(--brand-2)]" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </GlassCard>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* Checklist */}
      <GlassCard strong className="mt-6 p-6 md:p-8">
        <h3 className="font-display text-lg font-semibold">
          <CheckCircle2 className="mr-2 inline h-5 w-5 text-[color:var(--brand-3)]" />
          Pre-submit checklist
        </h3>
        <ul className="mt-4 grid gap-2 md:grid-cols-2">
          {checklist.map((c) => (
            <li key={c} className="flex gap-2 text-sm text-white/80">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--brand-3)]" />
              {c}
            </li>
          ))}
        </ul>
      </GlassCard>
    </section>
  );
}
