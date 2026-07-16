import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, TrendingUp, CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/components/site/GlassCard";
import { stories } from "@/lib/portfolio-data";

export const Route = createFileRoute("/success-stories/$slug")({
  loader: ({ params }) => {
    const story = stories.find((s) => s.slug === params.slug);
    if (!story) throw notFound();
    return { story };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Story not found" }, { name: "robots", content: "noindex" }] };
    const { story } = loaderData;
    return {
      meta: [
        { title: `${story.client} — Success Story | FHDTech` },
        { name: "description", content: `${story.industry} case study: ${story.before} → ${story.after}` },
        { property: "og:title", content: `${story.client} — Case Study` },
        { property: "og:url", content: `https://ghlshowcase.fhdtech.com/success-stories/${story.slug}` },
      ],
      links: [{ rel: "canonical", href: `https://ghlshowcase.fhdtech.com/success-stories/${story.slug}` }],
    };
  },
  component: StoryDetail,
});

function StoryDetail() {
  const { story: s } = Route.useLoaderData();
  return (
    <div className="mx-auto max-w-5xl px-4 pt-32 pb-24">
      <Link
        to="/success-stories"
        className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm hover:bg-white/10"
      >
        <ArrowLeft className="h-4 w-4" /> All success stories
      </Link>
      <div className="mt-6">
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wider text-white/80">
          {s.industry}
        </span>
        <h1 className="mt-4 font-display text-4xl font-semibold md:text-6xl">{s.client}</h1>
        <div className="mt-3 text-sm text-white/60">{s.timeline}</div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <GlassCard className="p-8">
          <h2 className="font-display text-xl font-semibold">Before</h2>
          <p className="mt-3 text-white/70">{s.before}</p>
        </GlassCard>
        <GlassCard className="p-8">
          <h2 className="font-display text-xl font-semibold">After</h2>
          <p className="mt-3 text-white/70">{s.after}</p>
        </GlassCard>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <GlassCard className="p-8">
          <h2 className="font-display text-xl font-semibold">Challenges</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            {s.challenges.map((c: string) => (
              <li key={c} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[color:var(--brand-2)]" />
                {c}
              </li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard className="p-8">
          <h2 className="font-display text-xl font-semibold">Solutions</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            {s.solutions.map((c: string) => (
              <li key={c} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--brand-3)]" />
                {c}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      <GlassCard strong className="mt-8 p-10 text-center">
        <TrendingUp className="mx-auto h-8 w-8 text-[color:var(--brand-3)]" />
        <div className="mt-3 text-xs uppercase tracking-widest text-white/60">Return on Investment</div>
        <div className="mt-2 font-display text-5xl font-semibold text-gradient">{s.roi}</div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {s.results.map((r: string) => (
            <div key={r} className="glass rounded-2xl p-4 text-sm">{r}</div>
          ))}
        </div>
      </GlassCard>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="glass grid aspect-[4/3] place-items-center rounded-2xl text-xs text-white/50">
            Screenshot {i + 1} placeholder
          </div>
        ))}
      </div>
    </div>
  );
}
