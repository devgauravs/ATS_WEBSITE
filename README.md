# Arthtech Supports (ATS) — Website

Production-ready Next.js App Router frontend foundation for **Arthtech Supports (ATS)**.

> **Note:** Full website pages are intentionally not implemented yet. This repository currently provides the verified architecture, configuration, providers, design system, reusable components, and testing setup.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with CSS design tokens (`Inter` font)
- **Client UI State:** Redux Toolkit + React Redux
- **Server/API State:** TanStack Query + Axios
- **Forms & Validation:** React Hook Form + Zod
- **Icons:** Lucide React
- **Quality & Testing:** ESLint, Prettier, Vitest, React Testing Library, Playwright

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

   _(On Windows PowerShell where script execution is restricted, use `npm.cmd` instead of `npm`.)_

2. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Update `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_API_BASE_URL` as needed. Never commit `.env.local` or expose secrets with the `NEXT_PUBLIC_` prefix.

3. **Run development server**

   ```bash
   npm run dev
   ```

## Scripts

| Command                | Description                                    |
| :--------------------- | :--------------------------------------------- |
| `npm run dev`          | Start local development server                 |
| `npm run build`        | Create production build                        |
| `npm run start`        | Run production server                          |
| `npm run lint`         | Run ESLint (includes 200-line file limit)      |
| `npm run type-check`   | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run test`         | Run Vitest unit & component tests              |
| `npm run test:e2e`     | Run Playwright end-to-end tests                |
| `npm run format`       | Format files with Prettier                     |
| `npm run format:check` | Check formatting without modifying files       |
| `npm run audit:deps`   | Run `npm audit` for dependency security checks |

## Project Structure

```text
src/
├── app/
│   ├── (website)/          # Public website route group
│   ├── api/                # Future Next.js Route Handlers
│   ├── error.tsx           # Global error boundary
│   ├── globals.css         # Tailwind CSS & design tokens
│   ├── layout.tsx          # Root layout & providers
│   ├── loading.tsx         # Global loading UI
│   ├── not-found.tsx       # Custom 404 page
│   ├── robots.ts           # Dynamic robots.txt
│   └── sitemap.ts          # Dynamic sitemap.xml foundation
├── components/
│   ├── common/             # AppProviders, QueryProvider
│   ├── forms/              # Future reusable form modules
│   ├── home/               # Future homepage sections
│   ├── layout/             # Header, Navbar, MobileNavigation, Footer, MainLayout
│   ├── shared/             # SocialLinks, Toast
│   ├── ui/                 # Button, Card, Badge, Input, Textarea, FormError, Loader, Modal, Breadcrumb, Container, Section, SectionHeading
│   └── BrandLogo.tsx
├── config/                 # env.ts (Zod validation), seo.ts (metadata/OG)
├── data/                   # Static data modules (to be added per feature)
├── features/               # Feature modules: contact, quote, blog, ui
├── hooks/                  # Custom reusable React hooks
├── lib/                    # axios.ts, constants.ts, query-client.ts, site-config.ts, utils.ts
├── schemas/                # Zod validation schemas
├── services/               # Axios API service layer
├── store/                  # Redux Toolkit store, provider, hooks, slices/
└── types/                  # Shared TypeScript interfaces
```

## Redux Toolkit Usage

- Store is created per client via `makeStore()` in `src/store/index.ts`.
- `makeServerSnapshotStore()` provides a deterministic read-only initial snapshot during Next.js 16 static prerendering, hydrating seamlessly into the real Redux store on the client.
- Use typed hooks from `src/store/hooks.ts`: `useAppDispatch`, `useAppSelector`, and `useAppStore`.
- Store only global client **UI state** in Redux (`uiSlice`, `appSlice`). Keep API responses in TanStack Query and form state in React Hook Form.

## TanStack Query & Axios

- `src/lib/axios.ts` defines the centralized `apiClient` using `NEXT_PUBLIC_API_BASE_URL` (falls back to `/api` in local development).
- `src/lib/query-client.ts` configures caching (`staleTime`, `gcTime`, retry defaults).
- Place API calls in `src/services/` rather than directly inside UI components.

## Reusable Component Guidelines

- Keep Server Components as the default; add `"use client"` only when hooks or browser interactivity are required.
- Import UI primitives from `@/components/ui` and layout shells from `@/components/layout`.
- Use CSS variables / Tailwind tokens (`bg-primary`, `text-navy`, `text-muted`, `border-border-soft`, `bg-light-blue`) instead of hardcoded hex values.

## Coding Standards

- **Strict 200-line limit:** Every `.ts` and `.tsx` file must be `≤ 200` lines including imports, comments, and blank lines. Enforced via ESLint `max-lines`.
- **No `any`:** Enforced via `@typescript-eslint/no-explicit-any`.
- **Single Responsibility:** Split large modules into smaller focused files.
- **Formatting:** Run `npm run format` before committing.

## Development Workflow

1. Create a feature branch.
2. Add components, schemas, and tests keeping every file under 200 lines.
3. Run `npm run type-check && npm run lint && npm run format:check && npm run test && npm run build`.
4. Commit only clean source files (never `.env*` secrets or generated artifacts).

## Security Note

Frontend security headers (`next.config.ts`), Zod input validation, and strict environment-variable handling reduce client-side risks, but **do not replace server, API, WAF, and hosting security**. Configure backend authorization, rate limiting, and TLS separately in production.
