import { createFileRoute } from "@tanstack/react-router";
import { Lightbulb, PencilLine, Box, Sparkles } from "lucide-react";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Proses — Rifaldy Tsaqif" },
      { name: "description", content: "Proses desain: ide, sketsa, model, render. Keahlian dan perangkat." },
      { property: "og:title", content: "Proses Desain — Rifaldy Tsaqif" },
      { property: "og:description", content: "Dari ide hingga render — bagaimana saya bekerja." },
    ],
  }),
  component: ProcessPage,
});

const steps = [
  {
    n: "01",
    title: "Ide",
    body: "Berjalan menyusuri tapak. Mengamati cuaca, pepohonan, cara orang sudah bergerak. Menulis sebelum menggambar.",
    Icon: Lightbulb,
  },
  {
    n: "02",
    title: "Sketsa",
    body: "Studi tinta dan pensil di atas kertas krem. Gambar berpikir lebih cepat daripada komputer manapun.",
    Icon: PencilLine,
  },
  {
    n: "03",
    title: "Model 3D",
    body: "SketchUp dan Rhino untuk massa, lalu Revit untuk detail. Cahaya dimodelkan di setiap skala.",
    Icon: Box,
  },
  {
    n: "04",
    title: "Render Akhir",
    body: "Lumion atau V-Ray untuk pass fotorealistis — diselesaikan dengan tangan di Photoshop dan Procreate.",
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
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Metode</p>
      <h1 className="font-display text-5xl md:text-6xl font-semibold mb-4">Proses desain</h1>
      <p className="text-muted-foreground max-w-xl mb-16">
        Empat langkah yang tenang. Mereka saling tumpang tindih, berulang, dan
        kadang bertentangan — tetapi urutannya kurang lebih benar.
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
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Perangkat</p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold mb-10">Keahlian & perangkat</h2>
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
