import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full sakura-dot" />
            <span className="font-display text-lg font-semibold">Aiko / atelier</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Architecture student & illustrator. Designing space with vision — quietly, deliberately.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-medium mb-3">Navigate</p>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/about" className="story-link">About</Link></li>
            <li><Link to="/projects" className="story-link">Projects</Link></li>
            <li><Link to="/process" className="story-link">Process</Link></li>
            <li><Link to="/contact" className="story-link">Contact</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-medium mb-3">Elsewhere</p>
          <ul className="space-y-2 text-muted-foreground">
            <li><a href="#" className="story-link">Instagram</a></li>
            <li><a href="#" className="story-link">Behance</a></li>
            <li><a href="#" className="story-link">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Aiko Tanaka. All rights reserved.</p>
          <p>Built with care, drawn with patience.</p>
        </div>
      </div>
    </footer>
  );
}
