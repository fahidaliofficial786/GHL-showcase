import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logoAsset from "@/assets/fhdtech-logo.png.asset.json";
import { cn } from "@/lib/utils";

type NavItem =
  | { to: string; label: string; children?: undefined }
  | { label: string; match: string[]; children: { to: string; label: string }[] };

const nav: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects & Automations" },
  { to: "/services", label: "Services" },
  { to: "/a2p", label: "A2P" },
  {
    label: "About",
    match: ["/about", "/success-stories"],
    children: [
      { to: "/about", label: "About" },
      { to: "/success-stories", label: "Success Stories" },
    ],
  },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={cn(
            "glass flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500",
            scrolled && "backdrop-saturate-200 shadow-2xl",
          )}
        >
          <Link to="/" className="group flex items-center gap-2" aria-label="FHDtech GHL Showcase — Home">
            <img
              src={logoAsset.url}
              alt="FHDtech GHL Showcase"
              className="h-14 w-auto md:h-16"
              width={340}
              height={64}
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => {
              if ("children" in n && n.children) {
                const active = n.match.some((m) => pathname.startsWith(m));
                return (
                  <div key={n.label} className="group relative">
                    <button
                      className={cn(
                        "relative inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm text-white/70 transition-colors hover:text-white",
                        active && "text-white",
                      )}
                    >
                      {active && (
                        <span className="absolute inset-0 -z-10 rounded-full bg-white/10" />
                      )}
                      {n.label}
                      <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180" />
                    </button>
                    <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                      <div className="glass min-w-[180px] rounded-2xl p-1.5 shadow-2xl">
                        {n.children.map((c) => (
                          <Link
                            key={c.to}
                            to={c.to}
                            className="block rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              const active = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-sm text-white/70 transition-colors hover:text-white",
                    active && "text-white",
                  )}
                >
                  {active && (
                    <span className="absolute inset-0 -z-10 rounded-full bg-white/10" />
                  )}
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center rounded-full bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-4 py-2 text-sm font-medium text-white shadow-lg shadow-[color:var(--brand)]/30 transition-transform hover:scale-[1.03]"
            >
              Book Free Consultation
            </Link>
            <button
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="glass mt-2 rounded-2xl p-2 lg:hidden">
            {nav.flatMap((n) =>
              "children" in n && n.children
                ? [
                    <div key={n.label} className="px-4 pt-2 pb-1 text-[10px] uppercase tracking-widest text-white/40">
                      {n.label}
                    </div>,
                    ...n.children.map((c) => (
                      <Link
                        key={c.to}
                        to={c.to}
                        className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/10"
                      >
                        {c.label}
                      </Link>
                    )),
                  ]
                : [
                    <Link
                      key={n.to}
                      to={n.to}
                      className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/10"
                    >
                      {n.label}
                    </Link>,
                  ],
            )}
            <Link
              to="/contact"
              className="mt-1 block rounded-xl bg-gradient-to-r from-[color:var(--brand)] to-[color:var(--brand-2)] px-4 py-3 text-center text-sm font-medium text-white"
            >
              Book Free Consultation
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
