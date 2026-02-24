import type { FastifyInstance } from "fastify";

export function registerNewsRoutes(app: FastifyInstance) {
  app.get("/news", async (request) => {
    const query = request.query as { category?: string };
    const category = query.category ?? "tecnologia";

    return {
      category,
      items: [
        {
          title: "IA acelera desenvolvimento de apps",
          summary: "Resumo FEAI com visão cristã: usar tecnologia com propósito e ética."
        }
      ]
    };
  });
}
