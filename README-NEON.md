# Migração para Neon Postgres — Chofer em Londres

O backend de banco de dados foi migrado de Supabase para **Neon Postgres** usando `@neondatabase/serverless`.

## 1. Variável de ambiente

Configure no `.env.local` (desenvolvimento) e nas variáveis de ambiente da **Vercel** (produção):

```env
DATABASE_URL=postgresql://usuario:senha@ep-seu-host.neon.tech/neondb?sslmode=require
```

*(Se conectar o Neon via integração oficial da Vercel, `DATABASE_URL` e `POSTGRES_URL` são preenchidas automaticamente — o cliente em `lib/db.ts` aceita ambas.)*

## 2. Criar as tabelas no Neon

Você pode escolher qualquer uma das duas opções:

- **Opção A (SQL Editor do Neon):** cole e execute o conteúdo de `scripts/neon-schema.sql`.
- **Opção B (CLI local com seed dos tours iniciais):** com `DATABASE_URL` no `.env.local`, rode:

```bash
pnpm tsx scripts/seed-neon.ts
```

Isso cria as tabelas `tours`, `appointments`, `contacts` e `transfers` (caso ainda não existam) e popula os tours iniciais sem duplicar slugs existentes.

## 3. Arquivos principais da integração

- `lib/db.ts` — conexão serverless com Neon (`getDb()`) e normalização de linhas de `tours`.
- `lib/admin-auth.ts` — autenticação administrativa por cookie (independente de Supabase).
- `app/api/tours/route.ts`, `app/api/tours/[slug]/route.ts`, `app/api/tours/search/route.ts` — APIs públicas consultando Neon.
- `app/api/bookings/create/route.ts` — gravação de reservas na tabela `appointments`.
- `app/api/admin/tours/**` — CRUD completo, ações em massa, importação e exportação via Neon.
- `services/tour-service.ts` — camada client-safe que consome as rotas `/api/tours*` sem expor credenciais do banco no navegador.
