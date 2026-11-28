# Gestor Financeiro Pessoal

Aplicação Angular para controle de receitas e despesas, consumindo uma API REST em Node.js (Express + Mongoose) com dados no MongoDB.

```
backend/    API REST (Node.js + Express + Mongoose)
frontend/   Aplicação Angular (criada com Angular CLI)
```

## Rodar tudo de uma vez (Windows)

```powershell
powershell -ExecutionPolicy Bypass -File .\iniciar.ps1
```

Abre três janelas: MongoDB (dados em `mongo-data/`), API em http://localhost:3000 e Angular (`ng serve`) em http://localhost:4200.

## Backend

Configuração em `backend/.env` (copie de `.env.example`):

| Variável      | Exemplo                                           | Descrição                      |
|---------------|---------------------------------------------------|--------------------------------|
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/gestor_financeiro`     | String de conexão com o MongoDB (local ou Atlas) |
| `PORT`        | `3000`                                            | Porta da aplicação             |

```bash
cd backend
npm install
npm start        # ou: npm run dev (reinicia ao salvar)
```

### Rotas

| Método | Rota                                   | Descrição |
|--------|----------------------------------------|-----------|
| GET    | `/api/movimentacoes`                   | Lista (filtros opcionais: `tipo`, `categoria`, `inicio`, `fim`) |
| GET    | `/api/movimentacoes/resumo`            | Totais de receitas, despesas e saldo (aceita os mesmos filtros) |
| GET    | `/api/movimentacoes/categorias`        | Categorias aceitas |
| GET    | `/api/movimentacoes/:id`               | Busca uma movimentação |
| POST   | `/api/movimentacoes`                   | Cria |
| PUT    | `/api/movimentacoes/:id`               | Atualiza |
| DELETE | `/api/movimentacoes/:id`               | Exclui |

Corpo de uma movimentação:

```json
{ "descricao": "Mercado", "tipo": "despesa", "categoria": "Alimentação", "valor": 432.5, "data": "2026-11-20" }
```

## Frontend

```bash
cd frontend
npm install
npm start        # http://localhost:4200
```

O endereço da API fica em `src/app/api.config.ts`.

Estrutura:

- `services/movimentacao.ts` — serviço que consome a API (HttpClient)
- `components/resumo` — cards de receitas, despesas e saldo
- `components/movimentacao-form` — cadastro/edição (Reactive Forms)
- `components/movimentacao-lista` — lista colorida por categoria, com filtros por tipo, categoria e período
- `models/movimentacao.ts` — interfaces e cores de cada categoria
