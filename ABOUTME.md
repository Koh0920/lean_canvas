# Lean Canvas

## Summary

A web-based Lean Canvas application that allows users to create, edit, and visualize Lean Canvas business model diagrams directly in the browser. Users can fill in all nine building blocks of the Lean Canvas (Customer Problem, Solution, Key Metrics, Unique Value Proposition, Unfair Advantage, Channels, Customer Segments, Cost Structure, Revenue Streams) through an interactive grid interface -- no template downloads required. The frontend is built with Astro + React, and the backend provides a REST API with a PostgreSQL database.

## Tech Stack

| Layer       | Technology                                                   |
|-------------|--------------------------------------------------------------|
| Frontend    | Astro (SSR), React 18, TypeScript, Tailwind CSS, shadcn/ui   |
| Backend     | Hono (lightweight web framework), Bun (runtime)              |
| Database    | PostgreSQL via Supabase, Prisma ORM                          |
| Deployment  | Vercel (via `@astrojs/vercel` server adapter)                |
| UI Libs     | Radix UI (Avatar), Lucide React, class-variance-authority    |
| Tooling     | Bun (package manager), Prisma Migrate, Astro Check           |

## Project Structure

```
lean_canvas/
├── codes/                          # Frontend (Astro SSR application)
│   ├── src/
│   │   ├── pages/
│   │   │   └── index.astro         # Main page -- renders the Lean Canvas grid
│   │   ├── components/
│   │   │   ├── LeanCanvas.tsx      # Core Lean Canvas grid layout (React)
│   │   │   ├── Box.tsx             # Individual editable canvas block (React)
│   │   │   ├── sidebar.tsx         # Collapsible sidebar navigation (React)
│   │   │   ├── pricing.tsx         # Pricing section (React, v0.dev generated)
│   │   │   ├── Header.astro        # Page header
│   │   │   ├── Footer.astro        # Page footer
│   │   │   ├── Card.astro          # Generic link card
│   │   │   └── ui/                 # shadcn/ui primitives
│   │   │       ├── button.tsx      # Button component
│   │   │       └── avatar.tsx      # Avatar component
│   │   ├── layouts/
│   │   │   └── Layout.astro        # HTML shell with global styles
│   │   ├── styles/
│   │   │   └── globals.css         # Tailwind base + shadcn/ui CSS variables
│   │   └── lib/
│   │       └── utils.ts            # cn() utility (clsx + tailwind-merge)
│   ├── public/                     # Static assets (SVGs, placeholder avatar)
│   ├── astro.config.mjs            # Astro config (Vercel adapter, React + Tailwind)
│   ├── tailwind.config.mjs         # Tailwind config (shadcn/ui theme)
│   └── components.json             # shadcn/ui component configuration
│
├── backend/                        # Backend (Hono API server)
│   ├── src/
│   │   ├── index.ts                # Entry point -- creates Hono app, registers routes
│   │   └── api/user/route.ts       # GET /users -- fetches all users from DB
│   ├── prisma/
│   │   ├── schema.prisma           # Prisma schema (User model, PostgreSQL)
│   │   └── migrations/             # Database migrations
│   ├── package.json                # Bun dependencies (hono, prisma, @prisma/client)
│   └── .env                        # Database connection string (Supabase)
│
├── .gitignore
└── ABOUTME.md                      # This file
```

## Key Features

1. **Interactive Lean Canvas Grid** -- Nine editable blocks representing the standard Lean Canvas sections, arranged in the canonical layout (Problem, Solution, Key Metrics, Unique Value, Unfair Advantage, Channels, Customer Segments, Cost Structure, Revenue Streams).

2. **Auto-Resizing Text Areas** -- Each canvas block uses a textarea that auto-expands vertically as the user types, providing a smooth editing experience.

3. **Collapsible Sidebar** -- A sidebar navigation panel with links to White Canvas, History, Popular Examples, and Settings; can be toggled open/closed.

4. **AI-Assisted Generation** -- An "AI Generate" button is present, intended to auto-populate the canvas using AI (placeholder functionality).

5. **Save / Persistence** -- A "Save" button allows persisting the current canvas state (backed by the Hono API and PostgreSQL database).

6. **Dark Mode Support** -- Tailwind-based theme with CSS custom properties for light/dark mode via the `.dark` class.

7. **Responsive Layout** -- Flexbox and Tailwind grid layout adapting to different screen sizes.

8. **REST API Backend** -- A minimal Hono server with a `/users` endpoint returning user records from a PostgreSQL (Supabase) database via Prisma.

9. **Deployed on Vercel** -- The frontend is configured for server-side rendering via the Vercel serverless adapter.
