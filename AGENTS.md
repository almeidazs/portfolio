# almeidazs.com

Personal portfolio, open source. Next.js App Router with Cache Components, MDX content, Tailwind v4. Bun is the package manager, script runner and test runner; Next runs on Node (24 on Vercel).

## Commands

- `bun dev` / `bun run build` / `bun start`
- `bun run lint` (Ultracite: oxfmt + oxlint) · `bun run format` to fix
- `bun run typecheck` (`next typegen && tsc`) · `bun test`
- `bun run doctor` (react-doctor, local only: no supply-chain scan, no telemetry)
- `bun run check` runs all of the above

## Environment

- `AI_GATEWAY_API_KEY` (local only; Vercel uses OIDC) powers `/api/ask`. Without it the assistant answers "unavailable". See `.env.example`.

## Architecture

```
content/                      authored content, no app logic
  blog/index.ts               post registry: slug → () => import('./<slug>/post.mdx')
  blog/<slug>/post.mdx        `export const metadata = {...}` validated by Zod; `readingTime` is added at build
  projects/index.ts           project data + case study registry
  projects/<slug>.mdx         case study
  profile.ts                  name, role, links
  experience.ts               companies and chapters
  notes.md                    extra, public notes for the Ask assistant
public/                       static assets (cv.pdf)
src/
  app/                        route files only (enforced by test/architecture.test.ts)
    layout.tsx not-found.tsx
    (site)/                   pages and their opengraph-image files
    (meta)/                   sitemap.ts, robots.txt/route.ts, feed.xml/route.ts
  features/<name>/            domain modules (blog, projects, profile)
    components/ lib/ schema.ts
    index.ts                  public isomorphic API (components, schemas, pure helpers)
    server.ts                 public server-only API (loaders, `import 'server-only'`)
  components/                 shared UI: index-row, section, page-header, layout/, theme/, mdx/, seo/ (JSON-LD, OG card)
  shared/                     cross-cutting utils (.ts only): site config, SEO, OG sizes, RSS, theme, formatting, cn
  styles/                     globals.css, fonts.ts
  types/                      every type, interface and enum (enforced by test)
  mdx-components.tsx          required by @next/mdx at this path
test/                         every test, mirroring src/ (enforced by test)
```

## Diagrams in posts

Hand-drawn, interactive diagrams use the sketch kit. Build geometry with `src/shared/sketch.ts` (`sketchBox`, `sketchCylinder`, `sketchArrow`, `sketchSelfArrow`, `sketchGuide`, `mergeLayers`; give every shape its own `seed`) in a server component placed next to the post (see `content/blog/sso/*.tsx`), then render it with `SketchFigure` plus one behaviour: `SketchSteps`, `SketchTap`, `SketchTravel` or `SketchGate`. Animated runs are described with `buildTimeline(start, segments, result)`: moves (`to`, `curve`), waits (`holdMs`) and timed events (`flash`, `draw`, `show`, `blip`). Only path strings and timings reach the client.

## Rules

- Shared utilities live in `src/shared/*.ts`; feature-specific logic stays in `src/features/<name>/lib`.
- Types, interfaces and enums live in `src/types/*.ts`. Zod schemas are checked against them with `satisfies z.ZodType<T>`.
- Tests live only in `test/**`.
- `src/app` holds route files only; styles, icons and helpers live elsewhere.
- Import a feature only through `@/features/<name>` or `@/features/<name>/server`. Deep imports are a lint error (tests are exempt).
- Content is registered with static imports: no filesystem reads, no dynamic import paths.
- Cache Components is on: no `dynamic`/`dynamicParams`/`revalidate` exports. Dynamic routes await `params` inside `<Suspense>` and call `notFound()` for unknown slugs.
- No `useEffect`, no client state for things the server or CSS can do. Dark only, no theme toggle. Client components: email composer, code copy, sketch diagrams and the Ask chat; the theme is applied before paint by an inline script (`src/shared/theme.ts`).
- Browser support: Chrome/Edge 111+, Firefox 128+, Safari 16.4+ (see `browserslist`; Tailwind v4 baseline).
- Motion: one entrance animation (`.rise`), disabled under `prefers-reduced-motion`.
- Code style: tabs, single quotes, arrow-function components, kebab-case filenames. Conventional Commits.
