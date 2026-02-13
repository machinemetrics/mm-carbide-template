# https://gallery.ecr.aws/docker/library/node
FROM public.ecr.aws/docker/library/node:24.4.1-alpine3.22 AS base

WORKDIR /app

# Copy package files for dependency installation
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && \
    npm cache clean --force

COPY index.html vite.config.ts ./
COPY /public ./public
COPY /src ./src


# Development build
FROM base AS development
RUN npm ci
ENTRYPOINT [ "npm", "run", "start" ]


# Production build
FROM base AS build
RUN npm run build && \
    ln -s /etc/config/default.json /app/dist/default.json

# https://images.chainguard.dev/directory/image/nginx/versions
FROM cgr.dev/chainguard/nginx:latest AS production
USER nginx:nginx

COPY --chown=root:nginx --chmod=040 nginx.conf /etc/nginx/conf.d/nginx.default.conf
COPY --chown=root:nginx --chmod=050 --from=build /app/dist /usr/share/nginx/html
