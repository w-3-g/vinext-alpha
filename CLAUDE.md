# TOLAR Back Office Portal — CLAUDE.md

## What This Is

**vinext-alpha** is the **TOLAR Back Office Portal** — an admin and management web application for the TOLAR platform. It is a Next.js App Router project currently in early scaffolding phase, with all data hardcoded as mock values.

The active branch (`claude/vinext-typeorm-integration-BuSry`) signals that TypeORM database integration is the next major milestone.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.1.6 (App Router) |
| UI Library | React 19 |
| Language | TypeScript 5 (strict mode) |
| Styling | Tailwind CSS v4 |
| Component Library | shadcn/ui (new-york style) |
| Primitives | Radix UI |
| Icons | Lucide React |
| Font | Inter variable (local woff2) |

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/login/          # Login page (no real auth yet)
│   ├── (portal)/              # Protected portal pages
│   │   ├── layout.tsx         # Portal shell: Sidebar + main
│   │   ├── dashboard/page.tsx # Overview: stat cards + activity table
│   │   ├── users/page.tsx     # User management table (mock data)
│   │   ├── reports/page.tsx   # Reports (scaffolded)
│   │   └── settings/page.tsx  # Settings (scaffolded)
│   ├── layout.tsx             # Root layout: Inter font, metadata
│   ├── page.tsx               # Redirects / → /dashboard
│   └── globals.css            # Tailwind + CSS theme tokens
├── components/
│   ├── header.tsx             # Page header: title, search, notifications, user menu
│   ├── sidebar.tsx            # Collapsible sidebar with nav + sign out
│   └── ui/                    # shadcn/ui components
└── lib/utils.ts               # cn() helper
```

---

## Path Alias

`@/` maps to `src/`. Always use `@/` imports, never relative `../../`.

---

## Design System

- **Theme**: Classic Blue + Soft White (professional/corporate)
- **Primary**: `#1a3a5c` (dark navy blue)
- **Sidebar**: `#0f2440` background, `#c8d6e5` text
- **Background**: `#f8f9fb`
- **Semantic colors**: `success`, `warning`, `danger`, `info` (defined in `globals.css` as CSS vars)
- **Badge variants** in use: `success`, `warning`, `danger`, `secondary`
- All theme tokens are CSS variables under `@theme inline` in `globals.css`

---

## Dev Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run lint     # ESLint
```

No test framework is set up yet.

---

## Current State (Scaffold)

- **Auth**: Login page exists but uses `setTimeout` + `window.location.href` — no real authentication
- **Data**: All page data is hardcoded static arrays — no API calls, no database
- **TypeORM**: Not yet integrated — planned (see active branch name)
- **API routes**: None exist yet

---

## Conventions

- Pages use `"use client"` where needed (most portal pages are client components)
- Layout components (`(portal)/layout.tsx`) are server components
- Use `ScrollArea` from shadcn for scrollable content areas inside the portal
- The `Header` component takes `title` and optional `description` props
- `cn()` from `@/lib/utils` for conditional class merging (clsx + tailwind-merge)
- No dark mode — single light theme only

---

## What's Next

- TypeORM integration (DB entities, data source config, migrations)
- Real authentication (session/JWT, middleware route protection)
- API routes (`src/app/api/`) for CRUD operations
- Connect pages to real data
