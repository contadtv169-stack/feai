import "dotenv/config";
import Fastify from "fastify";
import { registerChatRoutes } from "./routes/chat.js";
import { registerNewsRoutes } from "./routes/news.js";
import { registerPaymentRoutes } from "./routes/payments.js";

const app = Fastify({ logger: true });

app.get("/health", async () => ({ ok: true, service: "feai-api" }));
registerChatRoutes(app);
registerNewsRoutes(app);
registerPaymentRoutes(app);

const port = Number(process.env.API_PORT ?? 4000);
app.listen({ port, host: "0.0.0.0" }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
