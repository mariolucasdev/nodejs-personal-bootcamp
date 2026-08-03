# Aula 12 — Produção: logs, request ID, health probes e graceful shutdown

- Nível de log configurável (LOG_LEVEL)
- Request ID por requisição (genReqId)
- Reaproveitando o header x-request-id ou gerando com crypto.randomUUID()
- Liveness probe: GET /health/live (processo está de pé)
- Readiness probe: GET /health/ready (SELECT 1 no banco)
- Diferença entre liveness e readiness
- Graceful shutdown com SIGTERM e SIGINT
- app.close() + pool.end() antes de encerrar o processo
- process.exit(0) no sucesso, process.exit(1) na falha
