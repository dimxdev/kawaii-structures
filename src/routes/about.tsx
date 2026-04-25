import { createFileRoute } from "@tanstack/react-router";
import avatar from "@/assets/avatar.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Aiko Tanaka" },
      { name: "description", content: "About Aiko Tanaka, architecture student and illustrator based in Kyoto." },
      { property: "og:title", content: "About — Aiko Tanaka" },
      { property: "og:description", content: "Architecture student & illustrator based in Kyoto." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 md:px-10 py-20 md:py-28">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">About</p>
      <h1 className="font-display text-5xl md:text-6xl font-semibold mb-12 text-balance max-w-3xl">
        I design spaces the way I draw stories — patiently.
      </h1>

      <div className="grid gap-12 md:grid-cols-[260px_1fr] items-start">
        <div className="relative">
          <div className="absolute -top-4 -left-4 h-24 w-24 rounded-full bg-accent/70 -z-10" />
          <img
            src={avatar}
            alt="Aiko Tanaka illustration"
            loading="lazy"
            width={768}
            height={1024}
            className="w-full"
          />
          <div className="mt-4 text-xs text-muted-foreground space-y-1">
            <p>Aiko Tanaka</p>
            <p>Kyoto, Japan</p>
            <p>b. 2001</p>
          </div>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            I'm a fifth-year architecture student at the Kyoto Institute of
            Technology. My work sits between two languages I love equally —
            architectural minimalism and the slow, atmospheric storytelling of
            anime and manga.
          </p>
          <p>
            In buildings, I look for restraint: a single material handled with
            care, daylight as a structural element, plans that breathe. In
            drawings, I look for the opposite: weather, mood, the small human
            moment that makes a space feel inhabited.
          </p>

          <div className="pt-6 border-t border-border/60">
            <h2 className="font-display text-2xl text-foreground mb-3">Design philosophy</h2>
            <p>
              Architecture is a slow conversation with a place. I begin with
              walking, then sketching, then questions. The drawing is never
              the answer — it's the way I think out loud. A finished building,
              if I'm lucky, will keep that quietness intact.
            </p>
          </div>

          <div className="pt-6 border-t border-border/60 grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-foreground mb-2">Education</p>
              <p>M.Arch, Kyoto Institute of Technology — 2025</p>
              <p>Exchange, ETH Zürich — 2023</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-foreground mb-2">Recognition</p>
              <p>JIA Student Award — Finalist, 2024</p>
              <p>Tokyo Tea Pavilion Competition — 2nd, 2023</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
