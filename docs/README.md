# docs

The Paramour documentation site — a Fumadocs app on the Next.js App Router,
deployed to Vercel (`paramour.dev`).

The site is a workspace package that consumes `paramour` and
`@paramour-js/next` via `workspace:*`, so it builds after the packages in the
topological `pnpm build` and fails CI when a code change breaks its snippets
or routes. `pnpm build:packages` deliberately excludes it — that script
exists for fast package-only builds.

The site dogfoods paramour: every site-authored route is defined as a
paramour route object (see `app/**/route.def.ts`), `paramour check` gates the
build (see `scripts.build`), and `withTypedRoutes(..., { strict: true })`
backstops `next build` itself. The generated `paramour-env.d.ts` is committed.

Docs code blocks use Twoslash: every TypeScript snippet compiles against the
workspace packages during the build, so snippet rot is a CI failure. Snippets
import from package names (`paramour`, `@paramour-js/next`), never relative
paths.

## Deploys

paramour.dev documents the latest release, not the head of `main`. Vercel
skips the production build while `main` holds unreleased changesets
(`vercel-ignore.mjs`), and merging the Version Packages PR deploys everything
that was waiting. With nothing unreleased, a docs-only merge deploys right
away. PR previews are not affected.

That build starts when the Version Packages PR merges, so the site can be a
few minutes ahead of npm. If the publish fails, the site stays ahead until it
is fixed.

To fix the live docs while `main` has unreleased changesets:

1. Branch from the latest release tag (`paramour@<version>`), add the fix, and
   push the branch. Vercel builds a preview.
2. Promote that preview to production in the Vercel dashboard.
3. Merge the same fix to `main`, or the next release drops it.

## Documenting new API

From 1.0, API added in a minor release gets an "Added in 1.N" note on its
reference entry. The site has no version selector, so the note is how a reader
on an older 1.x knows the API may be missing.

## Commands

- `pnpm --filter docs dev` — local dev server
- `pnpm --filter docs build` — `paramour check` + production build
- `pnpm --filter docs run paramour` — regenerate `paramour-env.d.ts`
