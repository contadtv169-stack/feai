# API Documentation

## POST /chat
Body:
```json
{ "prompt": "Criar app SaaS", "context": "Next.js + Supabase" }
```

## GET /news?category=tecnologia
Retorna resumo de notícias por categoria.

## POST /payments/pixgo/create
Body:
```json
{ "userId": "uuid", "amount": 19.9 }
```

## Webhook PixGo
`POST /api/pixgo/webhook` (web app)
Eventos suportados:
- payment.completed
- payment.expired
- payment.refunded
