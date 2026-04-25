export function SiteFooter() {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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
            <li><a href="#tentang" onClick={(e) => handleNav(e, "#tentang")} className="story-link">Tentang</a></li>
            <li><a href="#proyek" onClick={(e) => handleNav(e, "#proyek")} className="story-link">Proyek</a></li>
            <li><a href="#proses" onClick={(e) => handleNav(e, "#proses")} className="story-link">Proses</a></li>
            <li><a href="#kontak" onClick={(e) => handleNav(e, "#kontak")} className="story-link">Kontak</a></li>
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
