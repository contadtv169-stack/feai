import type { FastifyInstance } from "fastify";
import { z } from "zod";

const chatSchema = z.object({
  prompt: z.string().min(1),
  context: z.string().optional()
});

export function registerChatRoutes(app: FastifyInstance) {
  app.post("/chat", async (request) => {
    const { prompt, context } = chatSchema.parse(request.body);
    const answer = `Com fé em Deus, resposta FEAI: ${prompt}${context ? ` | contexto: ${context}` : ""}`;
    return { answer };
  });
}
