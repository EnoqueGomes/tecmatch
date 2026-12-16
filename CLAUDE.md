# TecMatch

Marketplace de profissionais técnicos e engenheiros com registro no Crea (Curitiba e Paraná):
tecmatch.com.br. Dono: Enoque Gomes da Silva. Escreva código, textos e commits em português do Brasil.

## Estrutura

- `frontend/`: React 18 + Vite + Tailwind + React Query, publicado na Vercel
  (`vercel.json`; páginas de SEO pré-renderizadas por `scripts/prerender.mjs`).
- `backend/`: Express + Prisma (PostgreSQL) + Stripe + Zod, publicado no Render (Dockerfile).
  Módulos em `backend/src/modules/<nome>/` (routes, controller, service, schema).
- Assistente do site: `backend/src/modules/assistant/` (Claude, via `@anthropic-ai/sdk`) e
  `frontend/src/components/features/ChatWidget.tsx`. Sem `ANTHROPIC_API_KEY` o balão funciona
  no modo guiado e manda a pessoa para o WhatsApp.

## Regras

1. Segredos só em variáveis de ambiente (Render/Vercel); nunca no repositório, que é público.
2. O assistente nunca pede CPF, CNPJ, dados bancários, senhas ou cartão, e não inventa preços
   ou prazos. As instruções ficam em `assistant.prompt.ts` (texto puro, editável).
3. Modelo do assistente: `claude-haiku-5-5`, esforço `low`, `max_tokens` 1024 (o raciocínio
   conta no limite). Leia os blocos da resposta pelo `type` e trate `stop_reason: "refusal"`.
   Para mudar algo na integração com o Claude, use a skill `claude-api` (anthropics/skills).
4. Toda rota nova valida a entrada com Zod (`validate.middleware.ts`) e usa `asyncHandler`.
5. Mudança no banco: migração Prisma (`npm run prisma:migrate`), nunca SQL solto em produção.

## Conferir antes de entregar

```bash
cd backend && npm run typecheck
cd backend && DATABASE_URL=x JWT_SECRET=x npx tsx scripts/teste-assistente.ts   # assistente, sem gastar créditos
cd frontend && npm run typecheck && npm run build
```

Telas: use a skill `webapp-testing` (`.claude/skills/webapp-testing`) com o servidor do Vite:

```bash
python .claude/skills/webapp-testing/scripts/with_server.py --server "cd frontend && npm run dev" --port 5173 -- python seu_teste.py
```

## Como explicar ao Enoque

Passo a passo e sem supor experiência com terminal, Git, Vercel ou Render: diga onde clicar
e o que deve aparecer no fim.
