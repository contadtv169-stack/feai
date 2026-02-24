# FEAI - Faith Artificial Intelligence

"Com Deus no controle e a tecnologia em nossas mãos, vamos construir o impossível."

Plataforma completa com:
- Web (Next.js + React + Tailwind)
- API (Node + Fastify)
- Mobile iOS/Android (Expo + React Native)
- Banco e Auth (Supabase)
- Pagamentos PIX (PixGo)
- Vídeos IA com Remotion

## Estrutura
- `web`: Aplicação desktop com menu esquerdo, chat e painel FEAI.
- `api`: API de backend com PixGo e integrações.
- `mobile`: App com navegação inferior (Início, Chat, Salmos, Notícias, Produtos, Perfil).
- `supabase`: Migrações SQL e políticas.
- `video`: Vinheta e vídeo de demonstração usando Remotion.
- `docs`: Guias de deploy, env e produção.

## Segurança
- Não commitar segredos reais.
- Defina `PIXGO_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY` e demais variáveis em `.env`.
- O admin deve ser criado por usuário real no Supabase Auth; senha fixa em produção não é recomendada.

## Rodar local
```bash
npm install
npm run dev:web
npm run dev:api
npm run dev:mobile
npm run dev:video
```
