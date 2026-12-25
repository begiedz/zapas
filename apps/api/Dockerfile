# syntax=docker/dockerfile:1

FROM node:24-alpine AS migration

WORKDIR /workspace

RUN npm install -g pnpm@12.29.0

COPY . .

RUN pnpm install --frozen-lockfile

CMD ["pnpm", "--filter", "api", "db:migrate"]


FROM migration AS build

RUN pnpm --filter api test:all

RUN pnpm --filter api... run build

RUN pnpm --filter api --prod deploy --legacy /out


FROM node:24-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001

COPY --from=build --chown=node:node /out/ ./

USER node

EXPOSE 3001

CMD ["node", "dist/main.js"]
