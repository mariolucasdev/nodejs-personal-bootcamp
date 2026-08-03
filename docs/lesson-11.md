# Aula 11 — Migrations com SQL puro

- Migrations versionadas em arquivos .sql (migrations/)
- Convenção de nomes ordenáveis (001_, 002_...)
- Runner próprio de migrations (src/database/migrate.ts)
- Tabela de controle migrations (name UNIQUE + executed_at)
- Idempotência: migrations já executadas são puladas
- Uma transação por migration (BEGIN / COMMIT / ROLLBACK)
- node:fs/promises e node:path para ler os arquivos
- __dirname em ESM (fileURLToPath + import.meta.url)
- Script npm run migrate
- COPY migrations no Dockerfile (migrations dentro do container)
- .env.example como modelo das variáveis de ambiente
- Serviço migrate no docker-compose (command: npm run migrate)
- depends_on encadeado: postgres (healthy) → migrate → api
- condition: service_completed_successfully (API só sobe após migrations)
