## Production Docker Compose Template

When running the application in production it runs as a static site served by nginx. The container runs as non-root, has a read-only root file system without any capabilities.

```yaml
services:
  production:
    build:
      context: .
      target: production
    volumes:
      - ./public/default.json:/etc/config/default.json
    tmpfs:
      - /var/lib/nginx/tmp:size=1M
      - /var/run:size=5k
    ports:
      - "3000:8080"
    user: 65532:65532
    read_only: true
    privileged: false
    cap_drop:
      - ALL
    deploy:
      resources:
        limits:
          cpus: 0.1
          memory: 25M
        reservations:
          cpus: 0.01
          memory: 6M
```
