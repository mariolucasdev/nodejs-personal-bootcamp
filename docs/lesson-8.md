# Aula 8 — Autenticação com JWT e bcrypt

- Hash de senha com bcrypt (hash e compare, salt rounds)
- Nunca retornar password_hash nas respostas
- Registro de usuário (POST /auth/register)
- Login (POST /auth/login)
- @fastify/jwt (register com JWT_SECRET)
- Geração de token (reply.jwtSign com sub e email)
- Verificação de token (request.jwtVerify)
- Decorator authenticate (app.decorate)
- Protegendo rotas com hook preHandler
- Tipagem do Fastify com declare module (fastify.d.ts)
- Repository: buscar usuário com password_hash só no login
- Erros de autenticação: 401 (credenciais inválidas) e 409 (email já existe)
