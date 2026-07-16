export function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-blob absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-[color:var(--brand)]/25 blur-3xl" />
      <div className="animate-blob absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full bg-[color:var(--brand-2)]/25 blur-3xl [animation-delay:-6s]" />
      <div className="animate-blob absolute bottom-[-200px] left-1/3 h-[480px] w-[480px] rounded-full bg-[color:var(--brand-3)]/20 blur-3xl [animation-delay:-12s]" />
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />
    </div>
  );
}

export function Particles({ count = 24 }: { count?: number }) {
  const items = Array.from({ length: count });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((_, i) => {
        const size = 2 + ((i * 7) % 5);
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const delay = (i % 8) * -0.7;
        const dur = 5 + (i % 6);
        return (
          <span
            key={i}
            className="animate-float absolute rounded-full bg-white/70 shadow-[0_0_12px_rgba(255,255,255,0.7)]"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${dur}s`,
              opacity: 0.35 + ((i % 5) / 10),
            }}
          />
        );
      })}
    </div>
  );
}
