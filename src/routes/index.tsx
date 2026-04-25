import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import heroImg from "@/assets/hero-architecture.jpg";
import avatar from "@/assets/avatar.png";
import { ArrowRight, Lightbulb, PencilLine, Box, Sparkles, Mail, Instagram, Linkedin, Globe, Send, X } from "lucide-react";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rifaldy Tsaqif — Merancang Ruang dengan Visi" },
      {
        name: "description",
        content:
          "Portofolio Rifaldy Tsaqif, mahasiswa arsitektur yang memadukan desain minimalis dengan sensibilitas ilustratif yang tenang.",
      },
      { property: "og:title", content: "Rifaldy Tsaqif — Portofolio Arsitektur" },
      { property: "og:description", content: "Merancang ruang dengan visi. Portofolio arsitektur." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

const processSteps = [
  { n: "01", title: "Ide", body: "Berjalan menyusuri tapak. Mengamati cuaca, pepohonan, cara orang sudah bergerak. Menulis sebelum menggambar.", Icon: Lightbulb },
  { n: "02", title: "Sketsa", body: "Studi tinta dan pensil di atas kertas krem. Gambar berpikir lebih cepat daripada komputer manapun.", Icon: PencilLine },
  { n: "03", title: "Model 3D", body: "SketchUp dan Rhino untuk massa, lalu Revit untuk detail. Cahaya dimodelkan di setiap skala.", Icon: Box },
  { n: "04", title: "Render Akhir", body: "Lumion atau V-Ray untuk pass fotorealistis — diselesaikan dengan tangan di Photoshop dan Procreate.", Icon: Sparkles },
];

// Brand icons via simple-icons CDN (https://simpleicons.org). 'slug' matches their naming.
const skills: { name: string; slug: string; color: string }[] = [
  { name: "AutoCAD", slug: "autodesk", color: "0696D7" },
  { name: "Revit", slug: "autodeskrevit", color: "0696D7" },
  { name: "Rhino", slug: "rhinoceros", color: "801010" },
  { name: "Grasshopper", slug: "rhinoceros", color: "2F7D32" },
  { name: "SketchUp", slug: "sketchup", color: "005F9E" },
  { name: "Lumion", slug: "lumion", color: "1B6CB6" },
  { name: "V-Ray", slug: "chaos", color: "DC1E36" },
  { name: "Enscape", slug: "enscape", color: "FF7A00" },
  { name: "Photoshop", slug: "adobephotoshop", color: "31A8FF" },
  { name: "Illustrator", slug: "adobeillustrator", color: "FF9A00" },
  { name: "InDesign", slug: "adobeindesign", color: "FF3366" },
  { name: "Procreate", slug: "procreate", color: "000000" },
];

function HomePage() {
  const [activeProject, setActiveProject] = useState<typeof projects[number] | null>(null);
  const [sent, setSent] = useState(false);

  return (
    <div>
      {/* HERO */}
      <section id="beranda" className="relative isolate overflow-hidden scroll-mt-16">
        <div className="absolute inset-0 -z-10">
          <img src={heroImg} alt="" width={1920} height={1280} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
          <div className="absolute top-1/4 right-[12%] h-2 w-2 rounded-full sakura-dot opacity-70 animate-drift" />
          <div className="absolute top-1/3 right-[20%] h-1.5 w-1.5 rounded-full sakura-dot opacity-50 animate-drift [animation-delay:1.5s]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 md:px-10 pt-28 pb-32 md:pt-40 md:pb-48 min-h-[88vh] flex flex-col justify-end">
          <div className="max-w-3xl animate-fade-up">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
              <span className="h-px w-8 bg-foreground/40" />
              Portofolio · 2020 — 2025
            </p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] text-balance">
              Merancang ruang <br />
              <span className="italic text-foreground/80">dengan visi.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base md:text-lg text-muted-foreground text-balance">
              Saya Rifaldy Tsaqif — mahasiswa arsitektur. Saya menggambar bangunan yang
              tenang, menyketsa dunia yang ramai, dan mencari saat keduanya bertemu.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#proyek"
                onClick={(e) => { e.preventDefault(); document.querySelector("#proyek")?.scrollIntoView({ behavior: "smooth" }); }}
                className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Lihat Proyek
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#tentang"
                onClick={(e) => { e.preventDefault(); document.querySelector("#tentang")?.scrollIntoView({ behavior: "smooth" }); }}
                className="text-sm story-link text-foreground"
              >
                Tentang saya
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-y border-border/60 bg-paper">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-10 grid gap-6 md:grid-cols-3 text-sm">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Disiplin</p>
            <p className="mt-2">Arsitektur · Ilustrasi · Narasi spasial</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Saat ini</p>
            <p className="mt-2">Mahasiswa Arsitektur, Universitas Gadjah Mada</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Tersedia untuk</p>
            <p className="mt-2">Magang · Kolaborasi · Pesanan ilustrasi</p>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section id="tentang" className="scroll-mt-16 mx-auto max-w-5xl px-6 md:px-10 py-24 md:py-32">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Tentang</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold mb-12 text-balance max-w-3xl">
          Saya merancang ruang seperti saya menggambar cerita — dengan sabar.
        </h2>

        <div className="grid gap-12 md:grid-cols-[260px_1fr] items-start">
          <div className="relative">
            <div className="absolute -top-4 -left-4 h-24 w-24 rounded-full bg-accent/70 -z-10" />
            <img src={avatar} alt="Ilustrasi Rifaldy Tsaqif" loading="lazy" width={768} height={1024} className="w-full" />
            <div className="mt-4 text-xs text-muted-foreground space-y-1">
              <p>Rifaldy Tsaqif</p>
              <p>Yogyakarta, Indonesia</p>
              <p>l. 2001</p>
            </div>
          </div>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Saya mahasiswa arsitektur tingkat akhir di Universitas Gadjah Mada.
              Karya saya berdiri di antara dua bahasa yang sama-sama saya cintai —
              minimalisme arsitektur dan penceritaan atmosferik yang lambat dari anime serta manga.
            </p>
            <p>
              Dalam bangunan, saya mencari kesederhanaan: satu material yang
              ditangani dengan hati-hati, cahaya alami sebagai elemen struktural,
              denah yang bernapas. Dalam gambar, saya mencari yang sebaliknya:
              cuaca, suasana, momen kecil manusiawi yang membuat ruang terasa dihuni.
            </p>
            <div className="pt-6 border-t border-border/60">
              <h3 className="font-display text-2xl text-foreground mb-3">Filosofi desain</h3>
              <p>
                Arsitektur adalah percakapan lambat dengan sebuah tempat. Saya
                memulai dengan berjalan, lalu menyketsa, lalu bertanya. Bangunan
                yang selesai, jika beruntung, akan tetap menjaga ketenangan itu.
              </p>
            </div>
            <div className="pt-6 border-t border-border/60 grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-foreground mb-2">Pendidikan</p>
                <p>S1 Arsitektur, Universitas Gadjah Mada — 2025</p>
                <p>Pertukaran Pelajar, ETH Zürich — 2023</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-foreground mb-2">Penghargaan</p>
                <p>IAI Student Award — Finalis, 2024</p>
                <p>Kompetisi Paviliun Teh Jakarta — Juara 2, 2023</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROYEK */}
      <section id="proyek" className="scroll-mt-16 bg-paper border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Indeks</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4">Proyek</h2>
          <p className="text-muted-foreground max-w-xl mb-16">
            Pilihan karya akademik dan pribadi — hunian, budaya, serta studi urban antara tahun 2022 hingga 2025.
          </p>

          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <button
                key={p.slug}
                onClick={() => setActiveProject(p)}
                className="group block hover-lift text-left"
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
                    <span className="text-background text-sm">Lihat detail →</span>
                  </div>
                  <span className="absolute top-4 left-4 text-xs uppercase tracking-[0.18em] text-background bg-foreground/70 backdrop-blur px-2 py-1 rounded-sm">
                    {p.category}
                  </span>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-medium">{p.name}</h3>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{p.year}</span>
                </div>
                <p className="text-sm text-muted-foreground">{p.location}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PROSES */}
      <section id="proses" className="scroll-mt-16 mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Metode</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4">Proses desain</h2>
        <p className="text-muted-foreground max-w-xl mb-16">
          Empat langkah yang tenang — saling tumpang tindih, berulang, namun urutannya kurang lebih benar.
        </p>

        <div className="relative grid gap-8 md:grid-cols-4">
          <div className="hidden md:block absolute top-8 left-8 right-8 h-px bg-border" />
          {processSteps.map(({ n, title, body, Icon }) => (
            <div key={n} className="relative bg-paper border border-border/60 rounded-md p-6 hover-lift">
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
      </section>

      {/* KEAHLIAN & PERANGKAT */}
      <section id="keahlian" className="scroll-mt-16 bg-paper border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-24 md:py-32">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Perangkat</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4">Keahlian & perangkat</h2>
          <p className="text-muted-foreground max-w-xl mb-16">
            Alat-alat yang setiap hari saya gunakan untuk menggambar, memodelkan, dan menyusun cerita ruang.
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {skills.map((s) => (
              <div
                key={s.name}
                className="group flex flex-col items-center gap-3 bg-background border border-border/60 rounded-md p-5 hover-lift transition-all hover:border-foreground/40"
              >
                <img
                  src={`https://cdn.simpleicons.org/${s.slug}/${s.color}`}
                  alt={s.name}
                  width={36}
                  height={36}
                  loading="lazy"
                  className="h-9 w-9 transition-transform duration-500 group-hover:scale-110"
                />
                <span className="text-xs text-center text-muted-foreground group-hover:text-foreground transition-colors">
                  {s.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" className="scroll-mt-16 mx-auto max-w-6xl px-6 md:px-10 py-24 md:py-32 grid gap-16 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Sapa</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6 text-balance">
            Mari rancang <br /> sesuatu yang tenang.
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
            Saat ini saya terbuka untuk magang, kolaborasi studio, dan pesanan
            ilustrasi kecil. Kirim pesan — biasanya saya membalas dalam beberapa hari.
          </p>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <a href="mailto:halo@rifaldy.studio" className="story-link">halo@rifaldy.studio</a>
            </li>
            <li className="flex items-center gap-3">
              <Instagram className="h-4 w-4 text-muted-foreground" />
              <a href="#" className="story-link">@rifaldy.atelier</a>
            </li>
            <li className="flex items-center gap-3">
              <Linkedin className="h-4 w-4 text-muted-foreground" />
              <a href="#" className="story-link">linkedin.com/in/rifaldytsaqif</a>
            </li>
            <li className="flex items-center gap-3">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <a href="#" className="story-link">behance.net/rifaldytsaqif</a>
            </li>
          </ul>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="bg-paper border border-border/60 rounded-md p-8 space-y-5"
        >
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Nama</label>
            <input required type="text" className="w-full bg-transparent border-b border-border focus:border-foreground outline-none py-2 text-sm transition-colors" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Email</label>
            <input required type="email" className="w-full bg-transparent border-b border-border focus:border-foreground outline-none py-2 text-sm transition-colors" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Pesan</label>
            <textarea required rows={5} className="w-full bg-transparent border-b border-border focus:border-foreground outline-none py-2 text-sm resize-none transition-colors" />
          </div>
          <button type="submit" className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity">
            {sent ? "Terkirim ✓" : "Kirim pesan"}
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </form>
      </section>

      {/* PROJECT MODAL */}
      {activeProject && (
        <div
          className="fixed inset-0 z-[60] bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-up"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative bg-background rounded-md max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveProject(null)}
              aria-label="Tutup"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 border border-border/60 hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-[16/10] overflow-hidden bg-muted">
              <img src={activeProject.gallery[0]} alt={activeProject.name} className="h-full w-full object-cover" />
            </div>
            <div className="p-8 md:p-10">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">{activeProject.category}</p>
              <div className="flex items-baseline justify-between gap-4 mb-2 flex-wrap">
                <h3 className="font-display text-3xl md:text-4xl font-semibold">{activeProject.name}</h3>
                <span className="text-sm text-muted-foreground">{activeProject.year} · {activeProject.location}</span>
              </div>
              <p className="text-muted-foreground leading-relaxed mt-6">{activeProject.description}</p>

              <div className="mt-8">
                <p className="text-xs uppercase tracking-[0.18em] text-foreground mb-3">Perangkat</p>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tools.map((t) => (
                    <span key={t} className="text-xs px-3 py-1 rounded-full border border-border">{t}</span>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {activeProject.gallery.slice(1).map((img, i) => (
                  <img key={i} src={img} alt="" className="w-full aspect-[4/3] object-cover rounded-md" />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
