import { createFileRoute, Link } from "@tanstack/react-router";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Proyek — Rifaldy Tsaqif" },
      { name: "description", content: "Proyek arsitektur, studi, dan gambar pilihan oleh Rifaldy Tsaqif." },
      { property: "og:title", content: "Proyek — Rifaldy Tsaqif" },
      { property: "og:description", content: "Proyek arsitektur dan gambar pilihan." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10 py-20 md:py-28">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Indeks</p>
      <h1 className="font-display text-5xl md:text-6xl font-semibold mb-4">Proyek</h1>
      <p className="text-muted-foreground max-w-xl mb-16">
        Pilihan karya akademik dan pribadi — hunian, budaya, serta studi urban
        antara tahun 2022 hingga 2025.
      </p>

      <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            to="/projects/$slug"
            params={{ slug: p.slug }}
            className={`group block hover-lift ${i % 2 === 1 ? "md:mt-16" : ""}`}
          >
            <div className="relative overflow-hidden rounded-md bg-muted aspect-[4/3]">
              <img
                src={p.thumb}
                alt={p.name}
                loading="lazy"
                width={1280}
                height={960}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end p-6 bg-gradient-to-t from-foreground/60 via-foreground/0 to-foreground/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-background text-sm">Lihat proyek →</span>
              </div>
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl font-medium">{p.name}</h2>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{p.year}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {p.category} · {p.location}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
