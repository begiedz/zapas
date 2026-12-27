<p align="center">
  <a href="http://zapas.begiedz.dev/" target="blank"><img src="https://zapas.begiedz.dev/icon.svg" width="120" alt="Zapas Logo" /></a>
</p>
<h1 align="center">Zapas</h1>
<p align="center">A food inventory management application designed to reduce food waste.</p>

Run commands from the repository root. Web is at [localhost:3000](http://localhost:3000) and the API reference is at [localhost:3001/docs](http://localhost:3001/docs).

## pnpm with PostgreSQL in Docker

Use Node.js 24 and pnpm 12.29.0. If `apps/api/.env` is missing, copy `apps/api/.env.example` and set `BETTER_AUTH_SECRET` to the output of `openssl rand -base64 32`.

```sh
pnpm install --frozen-lockfile
docker compose up -d --wait db
pnpm dev
```

## Docker Compose

`docker compose up --build -d --wait`

Stop the stack with:

`docker compose down`.

## Tests

Install dependencies with:
`pnpm install --frozen-lockfile`

Run unit tests with `pnpm test`.

Run API end-to-end tests with a separate PostgreSQL container.

```sh
docker compose -f compose.test.yaml up -d --wait
pnpm --filter api test:e2e
docker compose -f compose.test.yaml down
```
