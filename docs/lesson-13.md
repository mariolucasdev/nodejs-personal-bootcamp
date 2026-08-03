# Aula 13 — CI com GitHub Actions

- Workflow em .github/workflows/ci.yml
- Triggers: push e pull_request (main e develop)
- Job rodando em ubuntu-latest
- Variáveis de ambiente do job (DB_*, JWT_SECRET, NODE_ENV=test)
- Service container do Postgres (postgres:16-alpine)
- Healthcheck do service com pg_isready
- actions/checkout
- actions/setup-node (Node 22 + cache do npm)
- npm ci no CI (instalação reprodutível via lockfile)
- Pipeline: install → build → test
