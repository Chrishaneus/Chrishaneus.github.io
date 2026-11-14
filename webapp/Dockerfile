# Builds the static site, then serves build/ with nginx.
FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=2s --timeout=3s --start-period=5s --retries=15 \
  CMD wget -qO /dev/null http://127.0.0.1/ || exit 1
