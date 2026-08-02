# Aula 7 — Validação, Schemas e Tratamento de Erros

- Validação nativa do Fastify (JSON Schema)
- Schema de body (required, minLength, maxLength, format: email)
- Schema de params (id inteiro, minimum)
- additionalProperties: false
- Reuso de schemas entre rotas
- Erros de aplicação (AppError com statusCode)
- setErrorHandler global
- Erro de validação → 400
- Erro de negócio → statusCode do AppError
- Erro inesperado → 500
- Logger do Fastify
