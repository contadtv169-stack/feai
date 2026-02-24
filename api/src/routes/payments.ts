import type { FastifyInstance } from "fastify";
import { z } from "zod";

const paymentSchema = z.object({
  userId: z.string(),
  amount: z.number().min(10)
});

export function registerPaymentRoutes(app: FastifyInstance) {
  app.post("/payments/pixgo/create", async (request, reply) => {
    const body = paymentSchema.parse(request.body);
    const baseUrl = process.env.PIXGO_BASE_URL ?? "https://pixgo.org/api/v1";
    const apiKey = process.env.PIXGO_API_KEY;

    if (!apiKey) {
      return reply.status(500).send({ error: "PIXGO_API_KEY não configurada" });
    }

    const pixResponse = await fetch(`${baseUrl}/payment/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": apiKey
      },
      body: JSON.stringify({
        amount: body.amount,
        currency: "BRL",
        expiration_minutes: 20,
        metadata: { user_id: body.userId, plan: "paid" }
      })
    });

    const result = await pixResponse.json();
    return reply.status(pixResponse.status).send(result);
  });
}
