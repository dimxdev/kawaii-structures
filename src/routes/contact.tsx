import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Instagram, Linkedin, Globe, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Aiko Tanaka" },
      { name: "description", content: "Get in touch — collaborations, internships, drawing commissions." },
      { property: "og:title", content: "Contact — Aiko Tanaka" },
      { property: "og:description", content: "Get in touch with Aiko." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-6 md:px-10 py-20 md:py-28 grid gap-16 md:grid-cols-2">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Say hello</p>
        <h1 className="font-display text-5xl md:text-6xl font-semibold mb-6 text-balance">
          Let's design <br /> something quiet.
        </h1>
        <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
          I'm currently open to internships, studio collaborations and small
          illustration commissions. Send a note — I usually reply within a few days.
        </p>

        <ul className="space-y-4 text-sm">
          <li className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <a href="mailto:hello@aiko.studio" className="story-link">hello@aiko.studio</a>
          </li>
          <li className="flex items-center gap-3">
            <Instagram className="h-4 w-4 text-muted-foreground" />
            <a href="#" className="story-link">@aiko.atelier</a>
          </li>
          <li className="flex items-center gap-3">
            <Linkedin className="h-4 w-4 text-muted-foreground" />
            <a href="#" className="story-link">linkedin.com/in/aikotanaka</a>
          </li>
          <li className="flex items-center gap-3">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <a href="#" className="story-link">behance.net/aiko</a>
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
          <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Name</label>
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
          <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Message</label>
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
          {sent ? "Sent ✓" : "Send message"}
          <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </form>
    </div>
  );
}
