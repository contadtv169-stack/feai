"use client";

import { useState } from "react";

export default function AdminPage() {
  const [input, setInput] = useState("");
  const [ok, setOk] = useState(false);

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-bold">Painel Admin FEAI</h1>
      <p className="mt-2 text-sm text-slate-600">Acesso administrativo para gerenciar usuários, planos e webhooks.</p>
      {!ok ? (
        <div className="mt-6 rounded-xl bg-white p-4 shadow">
          <label className="text-sm font-medium">Senha admin</label>
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="mt-2 w-full rounded-lg border border-slate-300 p-2"
          />
          <button
            onClick={() => setOk(input === (process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? "1101112"))}
            className="mt-3 rounded-lg bg-brand-700 px-4 py-2 text-white"
          >
            Entrar
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-3 rounded-xl bg-white p-4 shadow">
          <p>Usuarios premium ativos</p>
          <p>Pagamentos PixGo concluídos</p>
          <p>Histórico de criação de apps e sites</p>
          <p>Exportação ZIP habilitada para plano pago</p>
        </div>
      )}
    </main>
  );
}
