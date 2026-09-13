# Blog Admin

API de administração para blog, construída com NestJS e PostgreSQL/MongoDB, com autenticação, rate limiting, auditoria e envio de e-mails.

## Visão geral

Este projeto expõe endpoints para:
- autenticação de administradores
- convite e onboarding de novos administradores
- gestão de artigos
- auditoria de ações do sistema
- uso de Redis para refresh tokens e rate limit

## Stack principal

- Node.js 22
- NestJS 11
- TypeScript
- PostgreSQL
- MongoDB
- Redis
- Argon2
- JWT
- Nodemailer
- Class Validator / Class Transformer
- Jest

## Estrutura principal

```bash
src/
├── app.module.ts
├── common/
├── config/
├── domain/
├── infrastructure/
├── modules/
│   ├── admin/
│   ├── articles/
│   ├── audit/
│   └── auth/
└── main.ts
```

## Scripts

```bash
npm install
npm run start:dev
npm run build
npm run test
npm run test:e2e
```

### Scripts úteis

- `npm run start`: inicia a aplicação em modo normal
- `npm run start:dev`: inicia com watch mode
- `npm run start:debug`: inicia com debug
- `npm run build`: compila a aplicação para `dist`
- `npm run test`: executa testes unitários
- `npm run test:e2e`: executa testes end-to-end

## Variáveis de ambiente

Crie um arquivo `.env` com base no `.example.env`:

```env
PORT=3000
MONGO_CONNECT=
POSTGRES_URL=
POSTGRES_USER=
POSTGRES_PASSWORD=
POSTGRES_DB=
JWT_SECRET=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
REDIS_URL=
SMTP_USER=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REFRESH_TOKEN=
APP_URL=http://localhost:5000
```

## Rotas

### Autenticação

Base: `/auth`

- `POST /auth/login` - login do admin
- `POST /auth/logout` - logout com refresh token

### Admin / Convites

Base: `/admin/invite`

- `POST /admin/invite/send` - envia convite para novo admin
- `POST /admin/invite/setup-mfa` - configura MFA
- `POST /admin/invite/complete` - finaliza cadastro do admin
- `POST /admin/invite/accept` - aceita convite
- `GET /admin/invite/accept?token=...` - valida token de convite

### Artigos

Base: `/articles`

- `POST /articles/create` - cria artigo
- `GET /articles` - lista artigos com paginação
- `GET /articles/:id` - busca artigo por ID
- `PUT /articles/:id` - atualiza artigo
- `DELETE /articles/:id` - remove artigo

### Auditoria

Base: `/audit`

- `GET /audit/records` - lista eventos do sistema

## Banco e serviços

- PostgreSQL: usado para autenticação, convites e auditoria
- MongoDB: usado para armazenamento de artigos
- Redis: usado para refresh tokens e rate limiting
- Gmail OAuth2: usado para envio de e-mails

## Execução local

```bash
npm install
npm run start:dev
```

A aplicação ficará disponível em:

```bash
http://localhost:3000
```

## Execução com Docker

```bash
docker compose up --build
```

A aplicação publicada pelo compose fica em:

```bash
http://localhost:5000
```

## Observações

- A API usa guards para autenticação e rate limit.
- A autenticação usa JWT + refresh token em Redis.
- O ambiente de produção deve ter todas as variáveis de ambiente configuradas corretamente.
