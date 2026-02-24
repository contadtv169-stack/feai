# Deploy FEAI

## Supabase
1. Criar projeto e aplicar SQL em `supabase/migrations/20260224_init_feai.sql`.
2. Configurar URL e chaves no `.env`.

## Web (Vercel)
1. Importar o repositório/pasta `FEAI` na Vercel.
2. Usar `Framework Preset: Next.js`.
3. Garantir que o arquivo `vercel.json` da raiz seja usado.
4. Configurar variáveis de ambiente do `.env.example`.
5. Definir webhook PixGo apontando para `/api/pixgo/webhook`.

## API (Railway/Render)
1. Deploy pasta `api`.
2. Definir `PIXGO_API_KEY` e `SUPABASE_SERVICE_ROLE_KEY`.

## Mobile (Expo/EAS)
1. `npm --workspace mobile run ios`
2. Para build iOS real, usar EAS Build.

## ZIP
Para exportar projeto:
```bash
Compress-Archive -Path .\* -DestinationPath .\feai-platform.zip -Force
```
