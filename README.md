# almeidazs.com

My personal site: portfolio, writing and CV.

Built with Next.js 16 (App Router, Cache Components), MDX, Tailwind CSS v4 and Bun. Statically rendered, one tiny client component, no tracking. Deployed on Vercel.

## Getting started

```bash
bun install   # also installs git hooks (lefthook)
bun dev
```

## Ask me anything

`/ask` answers questions about my work with an AI model through the Vercel AI Gateway, using only this site's content and `content/notes.md`. Locally, copy `.env.example` to `.env.local` and set `AI_GATEWAY_API_KEY`; on Vercel, OIDC handles authentication. Set a monthly budget in the AI Gateway dashboard.

## Scripts

| Command             | What it does                                |
| ------------------- | ------------------------------------------- |
| `bun dev`           | Start the dev server                        |
| `bun run build`     | Production build                            |
| `bun run lint`      | Check formatting and lint (Ultracite, oxc)  |
| `bun run format`    | Fix formatting and auto-fixable lint issues |
| `bun run typecheck` | Generate route types and run `tsc`          |
| `bun test`          | Unit tests                                  |
| `bun run check`     | Lint, typecheck and tests                   |

## Writing content

- **Post:** create `content/blog/<slug>/post.mdx`, export its metadata and register it in `content/blog/index.ts`. Drafts (`draft: true`) show up locally and on previews only.

    ```mdx
    export const metadata = {
    	title: 'My post',
    	description: 'One sentence summary.',
    	publishedAt: '2026-11-22',
    };
    ```

- **Project:** add an entry to `content/projects/index.ts`. For a case study page, write `content/projects/<slug>.mdx` and register it in `caseStudies`.
- **Profile and CV:** edit `content/profile.ts` and drop the PDF at `public/cv.pdf`.

See [AGENTS.md](./AGENTS.md) for architecture and conventions.
