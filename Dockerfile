FROM oven/bun:1.5.0@sha256:01967713f1169462f5d7a800801b3371a1061262bb44b9425a9049cee5d8eed8 AS bun
FROM node:24.22.3-trixie-slim@sha256:4d00acb4bcc42c454c4eb801526f7ad7f772ea3bd4fd168c5cc2e384abcbb9d4 AS build
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app
COPY package.json bun.lock .npmrc ./
RUN bun install --frozen-lockfile --production
COPY astro.config.mjs tsconfig.json ./
COPY scripts ./scripts
COPY src ./src
COPY public ./public
ARG SITE_ENV
RUN case "$SITE_ENV" in staging|production) ;; *) echo "Set SITE_ENV to staging or production at build time" >&2; exit 1 ;; esac \
    && SITE_ENV="$SITE_ENV" bun run build \
    && if [ "$SITE_ENV" = production ]; then \
         test -s dist/sitemap-index.xml && ! grep -q 'noindex' dist/index.html; \
       else \
         test ! -e dist/sitemap-index.xml && grep -q 'noindex' dist/index.html; \
       fi

FROM nginx:1.31.8-alpine-slim@sha256:4c734d33ee731135dc9f2349914a34551c920f4451fca8bb05bf5880eb9079e8
RUN rm /usr/share/nginx/html/*.html
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
RUN nginx -t

EXPOSE 80
HEALTHCHECK --start-interval=2s --interval=30s --timeout=5s --start-period=5s CMD printf 'GET / HTTP/1.0\r\nHost: localhost\r\n\r\n' | nc -w 3 127.0.0.1 80 | grep -q '^HTTP/1.[01] 200'
