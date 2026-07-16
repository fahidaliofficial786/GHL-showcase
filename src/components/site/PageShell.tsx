import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative mx-auto max-w-7xl px-4 pt-32"
    >
      <div className="mx-auto max-w-3xl text-center">
        {eyebrow && (
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium uppercase tracking-widest text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--brand-2)]" />
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
          {title}
        </h1>
        {intro && <p className="mt-5 text-base text-white/70 md:text-lg">{intro}</p>}
      </div>
      <div className="mt-12">{children}</div>
    </motion.div>
  );
}
