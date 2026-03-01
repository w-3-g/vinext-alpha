# TOLAR — Back Office Portal

A professional back-office administration and management portal built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.

---

## Overview

The TOLAR Back Office Portal provides administrators and managers with a centralized interface for user management, reporting, and operational oversight. It features a collapsible sidebar navigation, a responsive header with search and notifications, and a clean Classic Blue theme.

**Current status:** UI scaffold — all data is mock/hardcoded. TypeORM database integration is in progress.

---

## Features

- **Dashboard** — KPI summary cards and recent activity feed
- **User Management** — User list with roles, status badges, and action menus
- **Reports** — Report browsing and generation (in progress)
- **Settings** — Portal configuration (in progress)
- **Collapsible Sidebar** — Icon-only or full-label navigation
- **Responsive Header** — Search, notification badge, and user account menu

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) — App Router |
| UI | [React 19](https://react.dev) |
| Language | TypeScript 5 (strict) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Components | [shadcn/ui](https://ui.shadcn.com) (new-york) |
| Primitives | [Radix UI](https://www.radix-ui.com) |
| Icons | [Lucide React](https://lucide.dev) |
| Font | Inter (variable, self-hosted) |
| Linting | ESLint 9 + Next.js config |

---

## Prerequisites

- **Node.js** 18.17 or later ([nodejs.org](https://nodejs.org))
- **npm** 9+ (bundled with Node.js)

Verify your versions:

```bash
node -v
npm -v
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd vinext-alpha
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app auto-redirects to `/dashboard`.

To access the login page directly: [http://localhost:3000/login](http://localhost:3000/login)

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimised production build |
| `npm run start` | Start production server (requires build first) |
| `npm run lint` | Run ESLint across the codebase |

---

## Project Structure

```
vinext-alpha/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   └── login/page.tsx       # Login page
│   │   ├── (portal)/
│   │   │   ├── layout.tsx           # Portal shell (Sidebar + main)
│   │   │   ├── dashboard/page.tsx   # Dashboard overview
│   │   │   ├── users/page.tsx       # User management
│   │   │   ├── reports/page.tsx     # Reports
│   │   │   └── settings/page.tsx    # Settings
│   │   ├── layout.tsx               # Root layout (font, metadata)
│   │   ├── page.tsx                 # Root redirect → /dashboard
│   │   └── globals.css              # Tailwind + theme CSS variables
│   ├── components/
│   │   ├── header.tsx               # Page header component
│   │   ├── sidebar.tsx              # Collapsible sidebar
│   │   └── ui/                      # shadcn/ui components
│   ├── fonts/
│   │   └── inter-var.woff2          # Self-hosted Inter variable font
│   └── lib/
│       └── utils.ts                 # cn() class merging utility
├── public/                          # Static assets
├── components.json                  # shadcn/ui configuration
├── next.config.ts                   # Next.js configuration
├── tsconfig.json                    # TypeScript configuration
└── eslint.config.mjs                # ESLint configuration
```

---

## Route Architecture

The app uses Next.js [route groups](https://nextjs.org/docs/app/building-your-application/routing/route-groups) to separate concerns:

| Route Group | Path | Purpose |
|---|---|---|
| `(auth)` | `/login` | Public authentication pages |
| `(portal)` | `/dashboard`, `/users`, `/reports`, `/settings` | Protected portal pages with sidebar layout |

The root `/` permanently redirects to `/dashboard`.

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the required values:

```bash
cp .env.example .env.local
```

> `.env.example` will be added when environment variables are introduced (e.g., during database integration).

All `.env*` files are gitignored and must never be committed.

---

## Design System

The portal uses a custom **Classic Blue + Soft White** theme defined entirely through CSS variables in `src/app/globals.css`.

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#1a3a5c` | Buttons, links, active states |
| `--color-sidebar` | `#0f2440` | Sidebar background |
| `--color-background` | `#f8f9fb` | Page background |
| `--color-success` | `#2e7d4f` | Success badges |
| `--color-warning` | `#c77c14` | Warning badges |
| `--color-danger` | `#c62828` | Error/danger states |

All tokens are available as Tailwind utility classes (e.g., `bg-primary`, `text-danger`, `bg-sidebar`).

---

## Adding shadcn/ui Components

This project uses shadcn/ui configured with the **new-york** style. To add a new component:

```bash
npx shadcn@latest add <component-name>
```

Example:

```bash
npx shadcn@latest add select
npx shadcn@latest add sheet
```

Components are installed to `src/components/ui/`.

---

## Code Conventions

- **Path alias**: Use `@/` for all imports (maps to `src/`). Never use relative `../../` imports.
- **Client components**: Add `"use client"` only where browser APIs or hooks are needed. Layouts are server components by default.
- **Class merging**: Use the `cn()` helper from `@/lib/utils` for conditional Tailwind classes.
- **TypeScript**: Strict mode is enabled. Avoid `any` — use proper types or `unknown`.
- **Formatting**: ESLint with `eslint-config-next` (Core Web Vitals + TypeScript rules).

---

## Roadmap

- [ ] TypeORM integration — entities, data source, migrations
- [ ] Authentication — session or JWT-based auth with route protection middleware
- [ ] API routes — REST endpoints under `src/app/api/`
- [ ] Live data — connect all pages to real database queries
- [ ] Testing — unit and integration test setup
- [ ] Dark mode support

---

## Contributing

1. Create a feature branch from the main branch
2. Make your changes following the code conventions above
3. Run `npm run lint` and ensure there are no errors
4. Open a pull request with a clear description of the change

---

## License

Private — all rights reserved.
