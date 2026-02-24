import { NextRequest, NextResponse } from "next/server";

const PIXGO_BASE_URL = process.env.PIXGO_BASE_URL ?? "https://pixgo.org/api/v1";
const PIXGO_API_KEY = process.env.PIXGO_API_KEY;

export async function POST(req: NextRequest) {
  if (!PIXGO_API_KEY) {
    return NextResponse.json({ error: "PIXGO_API_KEY não configurada" }, { status: 500 });
  }

  const body = await req.json();
  const amount = Number(body.amount ?? 19.9);

  if (Number.isNaN(amount) || amount < 10) {
    return NextResponse.json({ error: "Valor mínimo para PIX é R$ 10,00" }, { status: 400 });
  }

  const response = await fetch(`${PIXGO_BASE_URL}/payment/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": PIXGO_API_KEY
    },
    body: JSON.stringify({
      amount,
      currency: "BRL",
      expiration_minutes: 20,
      metadata: {
        user_id: body.userId,
        plan: "paid"
      }
    })
  });

  const data = await response.json();
  return NextResponse.json(data, { status: response.status });
}
