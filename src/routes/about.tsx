import { createFileRoute } from "@tanstack/react-router";
import avatar from "@/assets/avatar.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Tentang — Rifaldy Tsaqif" },
      { name: "description", content: "Tentang Rifaldy Tsaqif, mahasiswa arsitektur dan ilustrator." },
      { property: "og:title", content: "Tentang — Rifaldy Tsaqif" },
      { property: "og:description", content: "Mahasiswa arsitektur & ilustrator." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 md:px-10 py-20 md:py-28">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Tentang</p>
      <h1 className="font-display text-5xl md:text-6xl font-semibold mb-12 text-balance max-w-3xl">
        Saya merancang ruang seperti saya menggambar cerita — dengan sabar.
      </h1>

      <div className="grid gap-12 md:grid-cols-[260px_1fr] items-start">
        <div className="relative">
          <div className="absolute -top-4 -left-4 h-24 w-24 rounded-full bg-accent/70 -z-10" />
          <img
            src={avatar}
            alt="Ilustrasi Rifaldy Tsaqif"
            loading="lazy"
            width={768}
            height={1024}
            className="w-full"
          />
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
            minimalisme arsitektur dan penceritaan atmosferik yang lambat dari
            anime serta manga.
          </p>
          <p>
            Dalam bangunan, saya mencari kesederhanaan: satu material yang
            ditangani dengan hati-hati, cahaya alami sebagai elemen struktural,
            denah yang bernapas. Dalam gambar, saya mencari yang sebaliknya:
            cuaca, suasana, momen kecil manusiawi yang membuat ruang terasa dihuni.
          </p>

          <div className="pt-6 border-t border-border/60">
            <h2 className="font-display text-2xl text-foreground mb-3">Filosofi desain</h2>
            <p>
              Arsitektur adalah percakapan lambat dengan sebuah tempat. Saya
              memulai dengan berjalan, lalu menyketsa, lalu bertanya. Gambar
              tidak pernah menjadi jawaban — ia adalah cara saya berpikir
              dengan suara keras. Bangunan yang selesai, jika beruntung, akan
              tetap menjaga ketenangan itu.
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
    </div>
  );
}
