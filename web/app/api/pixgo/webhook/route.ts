import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

const secret = process.env.PIXGO_WEBHOOK_SECRET ?? "";

function verifySignature(payload: string, signature: string | null) {
  if (!secret || !signature) return false;
  const digest = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return digest === signature;
}

export async function POST(req: NextRequest) {
  const raw = await req.text();
  const signature = req.headers.get("x-pixgo-signature");

  if (!verifySignature(raw, signature)) {
    return NextResponse.json({ error: "Assinatura inválida" }, { status: 401 });
  }

  const event = JSON.parse(raw);
  const paymentStatus = event?.data?.status;
  const userId = event?.data?.metadata?.user_id;

  if (!userId) {
    return NextResponse.json({ error: "user_id não recebido" }, { status: 400 });
  }

  if (event.type === "payment.completed" || paymentStatus === "completed") {
    await supabaseAdmin.from("profiles").update({ plan: "paid", premium_enabled: true }).eq("id", userId);
    await supabaseAdmin.from("payments").insert({
      user_id: userId,
      provider: "pixgo",
      status: "completed",
      amount: event?.data?.amount ?? 19.9,
      payload: event
    });
  }

  if (event.type === "payment.expired" || event.type === "payment.refunded") {
    await supabaseAdmin.from("payments").insert({
      user_id: userId,
      provider: "pixgo",
      status: event.type.replace("payment.", ""),
      amount: event?.data?.amount ?? 0,
      payload: event
    });
  }

  return NextResponse.json({ ok: true });
}
