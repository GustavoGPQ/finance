# Finança — Deploy no Vercel

App de gestão financeira pessoal com backend persistente via **Vercel KV** (Redis gerenciado).

## Estrutura do projeto

```
financa-vercel/
├── index.html        ← Frontend completo (SPA)
├── api/
│   └── data.js       ← Serverless Function (GET/POST /api/data)
├── vercel.json       ← Configuração de rotas
├── package.json      ← Dependência: @vercel/kv
└── README.md
```

---

## Como fazer o deploy

### 1. Suba o código no GitHub

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/financa.git
git push -u origin main
```

### 2. Importe no Vercel

1. Acesse [vercel.com](https://vercel.com) → **Add New Project**
2. Conecte seu repositório GitHub
3. Clique em **Deploy** (sem precisar mudar nada nas configurações)

### 3. Crie o banco de dados KV

Depois do primeiro deploy:

1. No dashboard do projeto no Vercel, vá em **Storage**
2. Clique em **Create Database** → escolha **KV**
3. Dê um nome (ex: `financa-kv`) e clique em **Create**
4. Clique em **Connect to Project** e selecione seu projeto
5. Clique em **Connect**

O Vercel vai automaticamente adicionar as variáveis de ambiente necessárias (`KV_URL`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `KV_REST_API_READ_ONLY_TOKEN`) ao seu projeto.

### 4. Redeploy

Após conectar o KV, faça um redeploy para as variáveis entrarem em vigor:

1. No Vercel → **Deployments** → clique nos três pontos do último deploy → **Redeploy**

Pronto! O app estará disponível na URL gerada pelo Vercel (ex: `financa.vercel.app`).

---

## Como funciona o backend

- **GET /api/data** — carrega todos os dados salvos no KV
- **POST /api/data** — salva todos os dados no KV (chave `financa:data`, TTL de 1 ano)
- O frontend faz debounce de 800ms: salva automaticamente 800ms após qualquer alteração
- Um toast no canto inferior direito confirma quando os dados foram salvos (ou mostra erro)

## Observação sobre múltiplos usuários

Por padrão, todos que acessarem o mesmo domínio compartilham os mesmos dados (chave `financa:data`). É um app pensado para uso pessoal/privado. Se quiser separar por usuário, será necessário adicionar autenticação (ex: Vercel Auth, Clerk, ou NextAuth).
