# Build the static site with Hugo, then serve it with an unprivileged nginx.
FROM debian:bookworm-slim AS build
ARG HUGO_VERSION=0.170.0
ARG TARGETARCH=amd64
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && curl -fsSL "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_${HUGO_VERSION}_linux-${TARGETARCH}.tar.gz" \
  | tar -xz -C /usr/local/bin hugo
WORKDIR /src
COPY . .
RUN hugo --minify

FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/public /usr/share/nginx/html
EXPOSE 8080
