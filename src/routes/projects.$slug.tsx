import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects } from "@/data/projects";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.name} — Rifaldy Tsaqif` },
          { name: "description", content: loaderData.project.description },
          { property: "og:title", content: `${loaderData.project.name} — Rifaldy Tsaqif` },
          { property: "og:description", content: loaderData.project.description },
          { property: "og:image", content: loaderData.project.thumb },
        ]
      : [{ title: "Proyek — Rifaldy Tsaqif" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-display text-4xl mb-4">Proyek tidak ditemukan</h1>
      <Link to="/projects" className="story-link">← Kembali ke proyek</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-display text-3xl mb-4">Terjadi kesalahan</h1>
      <p className="text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();

  return (
    <article className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-24">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground story-link mb-10">
        <ArrowLeft className="h-4 w-4" /> Semua proyek
      </Link>

      <header className="grid gap-8 md:grid-cols-[1fr_auto] items-end mb-12">
        <h1 className="font-display text-5xl md:text-7xl font-semibold text-balance">
          {project.name}
        </h1>
        <div className="text-sm text-muted-foreground md:text-right space-y-1">
          <p>{project.year}</p>
          <p>{project.location}</p>
          <p>{project.category}</p>
        </div>
      </header>

      <div className="overflow-hidden rounded-md mb-6">
        <img
          src={project.gallery[0]}
          alt={project.name}
          width={1280}
          height={960}
          className="w-full h-auto object-cover"
        />
      </div>

      <div className="grid gap-12 md:grid-cols-3 my-16">
        <div className="md:col-span-2">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Konsep</p>
          <p className="text-lg leading-relaxed text-foreground/90">{project.description}</p>
        </div>
        <aside>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Perangkat</p>
          <ul className="flex flex-wrap gap-2">
            {project.tools.map((t) => (
              <li key={t} className="text-xs px-3 py-1 rounded-full border border-border/80">
                {t}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {project.gallery.slice(1).map((img, i) => (
          <div key={i} className="overflow-hidden rounded-md bg-muted">
            <img
              src={img}
              alt={`${project.name} — tampilan ${i + 2}`}
              loading="lazy"
              width={1280}
              height={960}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}
      </div>
    </article>
  );
}
