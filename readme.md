# Prisma Mastery

Projeto pessoal para praticar Prisma ORM com Express e PostgreSQL.

## Stack

- Node.js + TypeScript
- Express
- Prisma 7
- PostgreSQL

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Crie um arquivo `.env` com:

```
DATABASE_URL="postgresql://usuario:senha@localhost:5432/nome_do_banco"
PORT=3000
```

3. Gere o client e aplique as migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

4. Inicie o servidor:

```bash
npm run dev
```

## Rotas

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/health` | Status do servidor |
| GET | `/usuarios` | Lista usuários |
| GET | `/usuarios/:id` | Busca um usuário |
| POST | `/usuarios` | Cria um usuário |
| DELETE | `/usuarios/:id` | Remove um usuário |

Exemplo de body para criar usuário:

```json
{
  "nome": "Samuel",
  "email": "samuel@email.com",
  "senha": "123456"
}
```
