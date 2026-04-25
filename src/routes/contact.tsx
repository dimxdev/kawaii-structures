import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Instagram, Linkedin, Globe, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Kontak — Rifaldy Tsaqif" },
      { name: "description", content: "Hubungi saya — kolaborasi, magang, dan pesanan ilustrasi." },
      { property: "og:title", content: "Kontak — Rifaldy Tsaqif" },
      { property: "og:description", content: "Hubungi Rifaldy." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-6 md:px-10 py-20 md:py-28 grid gap-16 md:grid-cols-2">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Sapa</p>
        <h1 className="font-display text-5xl md:text-6xl font-semibold mb-6 text-balance">
          Mari rancang <br /> sesuatu yang tenang.
        </h1>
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
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
        className="bg-paper border border-border/60 rounded-md p-8 space-y-5"
      >
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Nama</label>
          <input
            required
            type="text"
            className="w-full bg-transparent border-b border-border focus:border-foreground outline-none py-2 text-sm transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Email</label>
          <input
            required
            type="email"
            className="w-full bg-transparent border-b border-border focus:border-foreground outline-none py-2 text-sm transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Pesan</label>
          <textarea
            required
            rows={5}
            className="w-full bg-transparent border-b border-border focus:border-foreground outline-none py-2 text-sm resize-none transition-colors"
          />
        </div>
        <button
          type="submit"
          className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          {sent ? "Terkirim ✓" : "Kirim pesan"}
          <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </form>
    </div>
  );
}
