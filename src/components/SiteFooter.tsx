import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full sakura-dot" />
            <span className="font-display text-lg font-semibold">Rifaldy / atelier</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Mahasiswa arsitektur & ilustrator. Merancang ruang dengan visi —
            tenang, penuh pertimbangan.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-medium mb-3">Navigasi</p>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/about" className="story-link">Tentang</Link></li>
            <li><Link to="/projects" className="story-link">Proyek</Link></li>
            <li><Link to="/process" className="story-link">Proses</Link></li>
            <li><Link to="/contact" className="story-link">Kontak</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-medium mb-3">Temukan saya</p>
          <ul className="space-y-2 text-muted-foreground">
            <li><a href="#" className="story-link">Instagram</a></li>
            <li><a href="#" className="story-link">Behance</a></li>
            <li><a href="#" className="story-link">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Rifaldy Tsaqif. Hak cipta dilindungi.</p>
          <p>Dibangun dengan teliti, digambar dengan sabar.</p>
        </div>
      </div>
    </footer>
  );
}
