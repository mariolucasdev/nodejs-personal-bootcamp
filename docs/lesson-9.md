# Aula 9 — Testes automatizados com Vitest

- Vitest (instalação e vitest.config.ts)
- Scripts npm test e test:watch
- Refactor para testabilidade: buildApp() (app.ts) separado do listen (server.ts)
- Testes unitários do service
- Mocks com vi.spyOn e mockResolvedValue
- vi.clearAllMocks no beforeEach
- Testando erros: rejects.toMatchObject (404, 409)
- Verificando chamadas: toHaveBeenCalledWith, not.toHaveBeenCalled
- Testes de rotas com app.inject() (sem subir servidor HTTP)
- Rota protegida sem token → 401
- tsconfig: include/exclude (tests fora do build)
- deleteUser passa a validar existência (404)
