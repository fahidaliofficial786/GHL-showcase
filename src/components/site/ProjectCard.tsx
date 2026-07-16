import { Link } from "@tanstack/react-router";
import { Star, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/site/GlassCard";
import { projects } from "@/lib/portfolio-data";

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
