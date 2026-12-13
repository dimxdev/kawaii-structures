[English](README.md) | **Bahasa Indonesia**

# Kawaii Structures

Kawaii Structures adalah situs portofolio satu halaman yang dibuat untuk seorang teman, Rifaldy Tsaqif, mahasiswa arsitektur dan ilustrator. Situs ini memuat bagian hero, bagian tentang dengan pendidikan dan penghargaan, indeks proyek berisi enam proyek contoh, proses desain, daftar keahlian dan perangkat, serta formulir kontak. Isi halaman ditulis dalam bahasa Indonesia.

Situs ini adalah templat sisi depan. Seluruh data proyek berada dalam satu berkas, dan formulir kontak tidak mengirim apa pun ke server.

## Fitur

- Satu halaman dengan header menempel yang tautannya menggulir ke tiap bagian: Beranda, Tentang, Proyek, Proses, Keahlian, dan Kontak.
- Data proyek (nama, tahun, lokasi, kategori, deskripsi, perangkat, gambar galeri) disimpan di `src/data/projects.ts`.
- Enam proyek contoh dengan kategori Hunian, Budaya, Studi, dan Urban.
- Berkas rute untuk daftar proyek dan halaman detail tiap proyek (`/projects` dan `/projects/$slug`), serta rute tentang, proses, dan kontak yang terpisah.
- Bagian proses desain empat langkah: ide, sketsa, model 3D, render akhir.
- Formulir kontak yang memeriksa kolom wajib lalu menampilkan status "terkirim" di halaman. Formulir ini tidak memiliki backend, sehingga pesan tidak dikirim ke mana pun.
- Kumpulan komponen shadcn/ui (Radix UI) yang lengkap tersedia di `src/components/ui`.

## Teknologi

- React 19 dan TypeScript
- TanStack Start dan TanStack Router (perutean berbasis berkas)
- Tailwind CSS 4 dengan komponen shadcn/ui dan ikon Lucide
- Vite 7, dengan preset `@lovable.dev/vite-tanstack-config`
- Konfigurasi Cloudflare Workers (`wrangler.jsonc`) untuk penayangan
- ESLint dan Prettier

## Struktur proyek

```
src/
  assets/       Gambar hero, avatar, dan enam gambar proyek
  components/   SiteHeader, SiteFooter, dan komponen shadcn/ui
  data/         projects.ts (data proyek contoh)
  hooks/        use-mobile
  routes/       index, about, process, contact, projects, projects.$slug
  styles.css    Tema dan gaya global
wrangler.jsonc  Pengaturan Cloudflare Worker
vite.config.ts  Konfigurasi Vite
```

## Memulai

Prasyarat: Node.js (atau Bun, karena `bun.lockb` disertakan) dan npm.

```bash
npm install
npm run dev       # jalankan server pengembangan
npm run build     # build produksi
npm run preview   # pratinjau hasil build
npm run lint      # jalankan ESLint
npm run format    # rapikan dengan Prettier
```

Untuk mengubah isi, sunting `src/data/projects.ts` untuk proyek dan berkas di `src/routes` untuk teks tiap bagian.

## Konteks

Dibuat untuk seorang teman, Rifaldy Tsaqif, sekaligus sebagai latihan membangun situs portofolio dengan TanStack Start. Data proyek di `projects.ts` adalah konten contoh yang dapat diganti dengan karya asli.
