import { createFileRoute } from "@tanstack/react-router";
import { Lightbulb, PencilLine, Box, Sparkles } from "lucide-react";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process — Aiko Tanaka" },
      { name: "description", content: "Design process: idea, sketch, model, render. Skills and tools." },
      { property: "og:title", content: "Design Process — Aiko Tanaka" },
      { property: "og:description", content: "From idea to render — how I work." },
    ],
  }),
  component: ProcessPage,
});

const steps = [
  {
    n: "01",
    title: "Idea",
    body: "Walk the site. Notice the weather, the trees, the way people already move. Write before drawing.",
    Icon: Lightbulb,
  },
  {
    n: "02",
    title: "Sketch",
    body: "Ink and pencil studies on cream paper. The drawing thinks faster than the computer ever will.",
    Icon: PencilLine,
  },
  {
    n: "03",
    title: "3D Model",
    body: "SketchUp and Rhino for massing, then Revit for resolution. Light is modelled at every scale.",
    Icon: Box,
  },
  {
    n: "04",
    title: "Final Render",
    body: "Lumion or V-Ray for the photoreal pass — finished by hand in Photoshop and Procreate.",
    Icon: Sparkles,
  },
];

const skills = [
  "AutoCAD", "Revit", "Rhino", "Grasshopper", "SketchUp", "Lumion",
  "V-Ray", "Enscape", "Photoshop", "Illustrator", "InDesign", "Procreate",
];

function ProcessPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 py-20 md:py-28">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Method</p>
      <h1 className="font-display text-5xl md:text-6xl font-semibold mb-4">Design process</h1>
      <p className="text-muted-foreground max-w-xl mb-16">
        Four quiet steps. They overlap, repeat and contradict each other — but
        the order is roughly true.
      </p>

      <div className="relative grid gap-8 md:grid-cols-4">
        <div className="hidden md:block absolute top-8 left-8 right-8 h-px bg-border" />
        {steps.map(({ n, title, body, Icon }, i) => (
          <div
            key={n}
            className="relative bg-paper border border-border/60 rounded-md p-6 hover-lift"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background border border-border/60">
                <Icon className="h-5 w-5" />
              </div>
              <span className="font-display text-xl text-muted-foreground">{n}</span>
            </div>
            <h3 className="font-display text-xl font-medium mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

      <section className="mt-28">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Toolkit</p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold mb-10">Skills & tools</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((s) => (
            <span
              key={s}
              className="px-4 py-2 rounded-full border border-border/80 text-sm hover:bg-foreground hover:text-background transition-colors duration-300"
            >
              {s}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
