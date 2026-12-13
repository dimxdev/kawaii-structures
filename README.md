**English** | [Bahasa Indonesia](README.id.md)

# Kawaii Structures

Kawaii Structures is a single-page portfolio website built for a friend, Rifaldy Tsaqif, an architecture student and illustrator. It presents a hero section, an about section with education and awards, a project index with six sample projects, a design process, a skills and tools list, and a contact form. The page content is written in Indonesian.

The site is a front-end template. All project data lives in one file, and the contact form does not send anything to a server.

## Features

- Single page with a sticky header whose links scroll to the sections: Beranda, Tentang, Proyek, Proses, Keahlian, and Kontak.
- Project data (name, year, location, category, description, tools, gallery images) kept in `src/data/projects.ts`.
- Six sample projects in the categories Hunian (residential), Budaya (cultural), Studi (study), and Urban.
- Route files for project listing and per-project detail pages (`/projects` and `/projects/$slug`), plus separate about, process, and contact routes.
- A four-step design process section: idea, sketch, 3D model, final render.
- A contact form that checks the required fields and then shows a "sent" state in the page. It has no backend, so the message is not delivered anywhere.
- Large component set from shadcn/ui (Radix UI) available in `src/components/ui`.

## Tech stack

- React 19 and TypeScript
- TanStack Start and TanStack Router (file-based routing)
- Tailwind CSS 4 with shadcn/ui components and Lucide icons
- Vite 7, with the `@lovable.dev/vite-tanstack-config` preset
- Cloudflare Workers configuration (`wrangler.jsonc`) for deployment
- ESLint and Prettier

## Project structure

```
src/
  assets/       Hero image, avatar, and six project images
  components/   SiteHeader, SiteFooter, and shadcn/ui components
  data/         projects.ts (sample project data)
  hooks/        use-mobile
  routes/       index, about, process, contact, projects, projects.$slug
  styles.css    Theme and global styles
wrangler.jsonc  Cloudflare Worker settings
vite.config.ts  Vite configuration
```

## Getting started

Prerequisites: Node.js (or Bun, since a `bun.lockb` is included) and npm.

```bash
npm install
npm run dev       # start the development server
npm run build     # production build
npm run preview   # preview the build
npm run lint      # run ESLint
npm run format    # format with Prettier
```

To change the content, edit `src/data/projects.ts` for the projects and the files in `src/routes` for the text of each section.

## Context

Built for a friend, Rifaldy Tsaqif, and used to practice building a portfolio site with TanStack Start. The project entries in `projects.ts` are sample content, ready to be replaced with real work.
