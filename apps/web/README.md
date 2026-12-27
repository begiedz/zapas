# Zapas Web

Follow the [workspace setup instructions](../../README.md). From the repository root, use `pnpm dev:web` to run only Web and `pnpm --filter web typecheck` to check its types.

Vercel builds the Next.js app from `apps/web`. Set `API_URL` to the API origin so Next.js can proxy requests to `/api`.
