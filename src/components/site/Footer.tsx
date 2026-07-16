import { Link } from "@tanstack/react-router";
import { ArrowUp, Send } from "lucide-react";
import { technologies } from "@/lib/portfolio-data";
import { sites, socials, socialIconUrl, faviconUrl } from "@/lib/links";
import logoAsset from "@/assets/fhdtech-logo.png.asset.json";

export function Footer() {
  return (
    <footer className="relative z-10 mx-auto mt-24 max-w-7xl px-4 pb-10">
      <div className="glass-strong rounded-3xl p-8 md:p-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-flex items-center" aria-label="FHDtech GHL Showcase — Home">
              <img
                src={logoAsset.url}
                alt="FHDtech GHL Showcase"
                className="h-16 w-auto"
                width={340}
                height={64}
                loading="lazy"
              />
            </Link>
            <p className="mt-3 max-w-xs text-sm text-white/60">
              Premium GoHighLevel builds — CRMs, funnels, AI automations, and SaaS
              snapshots for businesses that want to scale without more headcount.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="glass grid h-9 w-9 place-items-center rounded-xl transition-transform hover:scale-110"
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
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              {[
                ["/", "Home"],
                ["/projects", "Projects & Automations"],
                ["/services", "Services"],
                ["/a2p", "A2P"],
                ["/success-stories", "Success Stories"],
                ["/about", "About"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
              My Sites
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              {sites.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 hover:text-white"
                  >
                    <img
                      src={faviconUrl(s.domain)}
                      alt=""
                      className="h-4 w-4 rounded-sm"
                      loading="lazy"
                    />
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
              Newsletter
            </h4>
            <p className="mt-4 text-sm text-white/60">
              One tactical GHL automation in your inbox, every week.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="glass mt-3 flex items-center gap-2 rounded-full p-1 pl-4"
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
              />
              <button className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] text-white">
                <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {technologies.slice(0, 8).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 md:flex-row">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} FHDTech · ghlshowcase.fhdtech.com — Built with GoHighLevel expertise.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white/80 transition-transform hover:scale-105"
          >
            <ArrowUp className="h-3.5 w-3.5" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
