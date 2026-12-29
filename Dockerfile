FROM oven/bun:1.5.0 AS bun
FROM node:24.22.3-trixie-slim AS build
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production
COPY astro.config.mjs tsconfig.json ./
COPY src ./src
COPY public ./public
RUN bun run build

FROM nginx:1.31.8-alpine
RUN rm /usr/share/nginx/html/*.html
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
RUN nginx -t

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s CMD printf 'GET / HTTP/1.0\r\nHost: localhost\r\n\r\n' | nc -w 3 127.0.0.1 80 | grep -q '^HTTP/1.[01] 200'
