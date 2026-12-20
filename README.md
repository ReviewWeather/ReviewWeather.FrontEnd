# ReviewWeather frontend

React + TypeScript single-page app for ReviewWeather, built with Vite.

## Run it

**With Docker** (together with the API and database), from the `ReviewWeather` solution folder:

```powershell
docker compose up -d --build
```

Then open http://localhost:3000. nginx serves the app and forwards `/api/*` to the API container.

**For frontend development** (instant reload on save), with the API running in Docker:

```powershell
npm install
npm run dev
```

Then open http://localhost:5173. Vite forwards `/api/*` to http://localhost:8080
(override with `API_PROXY_TARGET` in a `.env.local` file).

Other scripts: `npm run build` (typecheck + production build), `npm run typecheck`, `npm run lint`.

## Structure

```
src/
  main.tsx                 entry point: providers + router (like Program.cs)
  app/                     router (URL → page) and the data-cache setup
  api/                     the only place that calls fetch(); ApiError / ProblemDetails handling
  components/
    layout/                AppShell: top bar, navigation, page frame
    ui/                    reusable building blocks: Button, Card, Badge, Notice, EmptyState...
  features/
    repositories/          everything about repositories, grouped by feature:
      types.ts             TypeScript versions of the C# DTOs
      api.ts               one function per backend endpoint
      queries.ts           hooks that load/cache data (TanStack Query)
      components/          pieces used by the pages
      pages/               the screens the router shows
  pages/                   app-wide pages (not found, error)
  styles/                  design tokens (colors, spacing) and global CSS
```

Adding a new feature (e.g. pull requests) means adding a new folder under `features/`
with the same shape, plus a route in `app/router.tsx`.

## Libraries

- **React Router**: maps URLs to pages.
- **TanStack Query**: loads data from the API, caches it, and tracks loading/error states.
- **lucide-react**: icons.
- Styling uses plain CSS Modules (`*.module.css`): class names are scoped to one component,
  and all colors/sizes come from `src/styles/tokens.css` (light and dark mode).
