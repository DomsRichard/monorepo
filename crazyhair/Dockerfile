# Appli Nuxt 4 + Prisma 7. Build depuis la racine du dépôt (contexte ".").
# Node 24 comme à l'HFR (Prisma 7 supporte officiellement Node 20, 22 et 24).

# ---------- 1. Build ----------
FROM node:24-alpine AS build
WORKDIR /app
RUN apk add --no-cache openssl && corepack enable

COPY crazyhair/ ./
RUN pnpm install --frozen-lockfile && pnpm build

# Ne garder que les dépendances de production (prisma en fait partie : il applique les migrations)
RUN pnpm prune --prod --ignore-scripts

# ---------- 2. Image finale ----------
FROM node:24-alpine
WORKDIR /app
RUN apk add --no-cache openssl

# Injectés par le pipeline : SHA du commit et environnement (qa / prd)
ARG VERSION=dev
ARG ENVIRONMENT=local
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000 \
    NUXT_PUBLIC_APP_VERSION=${VERSION} \
    NUXT_PUBLIC_APP_ENV=${ENVIRONMENT}

COPY --from=build --chown=node:node /app/.output ./.output
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/prisma ./prisma
COPY --from=build --chown=node:node /app/scripts ./scripts
COPY --from=build --chown=node:node /app/prisma.config.ts /app/package.json ./

USER node
EXPOSE 3000

# Au démarrage : appliquer les migrations si une base est configurée, puis lancer le serveur
CMD ["sh", "-c", "if [ -n \"$DATABASE_URL\" ]; then ./node_modules/.bin/prisma migrate deploy || exit 1; else echo 'DATABASE_URL absente : migrations sautees'; fi; exec node .output/server/index.mjs"]
