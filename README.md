# matchgenes.in

Next.js (App Router) + Sanity CMS. Content is authored in the embedded
Sanity Studio at `/studio` and rendered with ISR.

## Running it locally

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev                     # http://localhost:5002
```

You need a Sanity project id and dataset before anything will render.
Both live in `.env.example` with notes on what each one is for. Get the
values from https://sanity.io/manage.

## Scripts

| command | what it does |
|---|---|
| `pnpm dev` | `next dev --port 5002` |
| `pnpm build` | `next build` |
| `pnpm start` | `next start --port 5002` |
| `pnpm lint` | `eslint --max-warnings 0` |
| `pnpm check-types` | `next typegen && tsc --noEmit` |
| `pnpm format` | `prettier --write "**/*.{ts,tsx,md}"` |
| `pnpm seed` | **destructive** - see the warning below |

## Careful: `pnpm seed` deletes content

`scripts/seed.ts` **deletes every content document in the target
dataset** and recreates it from the seed data checked into this repo. It
is not additive and there is no undo.

The dataset comes from `NEXT_PUBLIC_SANITY_DATASET`, which defaults to
`production`. Pointing a local `.env` at the live project and running
this will destroy the real site's content.

The script now refuses to touch `production` without an explicit flag,
and asks you to type the dataset name first:

```bash
pnpm seed --dry-run                 # show the target, write nothing
pnpm seed                           # non-production only, asks to confirm
pnpm seed --force-production        # required for the production dataset
```

Back up first:

```bash
npx sanity dataset export production backup.tar.gz
```

## Editing content

The Studio is served from this app at `/studio`. If it loads to a blank
page or an error saying the studio is not registered, the site's origin is
missing from the Sanity project's CORS allowlist - add it under
**API -> CORS origins** in sanity.io/manage, including the `www.` form.
