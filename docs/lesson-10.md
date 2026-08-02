# Aula 10 — Docker em produção: multi-stage build

- Multi-stage build (stage builder e stage production)
- Imagem final só com o necessário (COPY --from=builder /app/dist)
- npm ci --omit=dev (sem devDependencies em produção)
- NODE_ENV=production
- .dockerignore mais completo (tests, coverage, .env.*, Dockerfile, compose)
- postgres:16-alpine (imagem menor)
- healthcheck do Postgres (pg_isready)
- depends_on com condition: service_healthy (API só sobe com o banco pronto)
