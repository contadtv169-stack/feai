"use client";

import { useMemo, useState } from "react";
import { MENU_ITEMS, OFFICIAL_FEAI_QUOTE } from "@/lib/constants";

type MenuKey = (typeof MENU_ITEMS)[number];

export function DesktopApp() {
  const [active, setActive] = useState<MenuKey>("Início");
  const [chat, setChat] = useState("Com fé em Deus, vamos construir seu projeto da melhor forma possível.");

  const title = useMemo(() => `FEAI | ${active}`, [active]);

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-[280px_1fr]">
        <aside className="rounded-2xl bg-white/80 p-5 shadow-xl backdrop-blur">
          <h1 className="text-2xl font-bold text-brand-900">FEAI</h1>
          <p className="mt-2 text-sm text-slate-600">Faith Artificial Intelligence</p>
          <nav className="mt-6 space-y-2">
            {MENU_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={`w-full rounded-xl px-3 py-2 text-left transition ${
                  active === item ? "bg-brand-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
          <p className="mt-6 text-xs text-slate-500">{OFFICIAL_FEAI_QUOTE}</p>
        </aside>

        <section className="rounded-2xl bg-white/80 p-5 shadow-xl backdrop-blur">
          <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
          <p className="mt-2 text-sm text-slate-600">Com fé e excelência técnica, seu sistema está pronto para produção.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="font-semibold">Chat FEAI</h3>
              <p className="mt-2 text-sm text-slate-600">{chat}</p>
              <textarea
                className="mt-3 min-h-28 w-full rounded-lg border border-slate-300 p-2"
                value={chat}
                onChange={(e) => setChat(e.target.value)}
              />
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="font-semibold">Histórico de Projetos</h3>
              <ul className="mt-2 space-y-2 text-sm text-slate-700">
                <li>SaaS FEAI Dashboard</li>
                <li>Landing Page Animada</li>
                <li>App Mobile iOS FEAI</li>
              </ul>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="font-semibold">Salmo Inteligente</h3>
              <p className="mt-2 text-sm text-slate-600">Salmo 23: explicação, áudio e mensagem motivacional.</p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="font-semibold">Plano</h3>
              <p className="mt-2 text-sm text-slate-600">Gratuito: 5 criações/mês | Pago: R$ 19,90 com recursos premium.</p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
