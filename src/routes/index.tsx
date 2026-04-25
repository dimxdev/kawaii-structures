import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-architecture.jpg";
import avatar from "@/assets/avatar.png";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aiko Tanaka — Designing Space with Vision" },
      {
        name: "description",
        content:
          "Portfolio of Aiko Tanaka, architecture student blending minimalist design with quiet, illustrative sensibility.",
      },
      { property: "og:title", content: "Aiko Tanaka — Architecture Portfolio" },
      { property: "og:description", content: "Designing space with vision. Architecture portfolio." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <div>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImg}
            alt=""
            width={1920}
            height={1280}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
          {/* Subtle anime sky overlay — soft glow + tiny petal */}
          <div className="absolute top-1/4 right-[12%] h-2 w-2 rounded-full sakura-dot opacity-70 animate-drift" />
          <div className="absolute top-1/3 right-[20%] h-1.5 w-1.5 rounded-full sakura-dot opacity-50 animate-drift [animation-delay:1.5s]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 md:px-10 pt-28 pb-32 md:pt-40 md:pb-48 min-h-[88vh] flex flex-col justify-end">
          <div className="max-w-3xl animate-fade-up">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
              <span className="h-px w-8 bg-foreground/40" />
              Portfolio · 2020 — 2025
            </p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] text-balance">
              Designing space <br />
              <span className="italic text-foreground/80">with vision.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base md:text-lg text-muted-foreground text-balance">
              I'm Aiko — an architecture student in Kyoto. I draw quiet buildings,
              sketch loud worlds, and look for the moment they meet.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="text-sm story-link text-foreground"
              >
                About me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-y border-border/60 bg-paper">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-10 grid gap-6 md:grid-cols-3 text-sm">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Discipline</p>
            <p className="mt-2">Architecture · Illustration · Spatial narrative</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Currently</p>
            <p className="mt-2">M.Arch candidate, Kyoto Institute of Technology</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Available for</p>
            <p className="mt-2">Internships · Collaborations · Drawing commissions</p>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Selected work</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold">Recent projects</h2>
          </div>
          <Link to="/projects" className="hidden sm:inline-flex items-center gap-1 text-sm story-link">
            All projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group block hover-lift"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="relative overflow-hidden rounded-md bg-muted aspect-[4/5]">
                <img
                  src={p.thumb}
                  alt={p.name}
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
                <span className="absolute top-4 left-4 text-xs uppercase tracking-[0.18em] text-background bg-foreground/70 backdrop-blur px-2 py-1 rounded-sm">
                  {p.category}
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="font-display text-xl font-medium">{p.name}</h3>
                <span className="text-xs text-muted-foreground">{p.year}</span>
              </div>
              <p className="text-sm text-muted-foreground">{p.location}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="bg-paper border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 grid gap-12 md:grid-cols-2 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 h-32 w-32 rounded-full bg-accent/60 -z-10" />
            <img
              src={avatar}
              alt="Illustration of Aiko"
              loading="lazy"
              width={768}
              height={1024}
              className="w-full max-w-sm mx-auto"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">About</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6">
              Quiet buildings, <br /> drawn worlds.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I grew up between blueprints and sketchbooks. My architecture is
              minimal and material; my illustrations are the inverse — soft,
              narrative, slightly elsewhere. Both ask the same question: how does
              a place make us feel?
            </p>
            <Link to="/about" className="story-link text-sm">Read more →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
