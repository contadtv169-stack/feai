export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-lime-100 px-6 py-12">
      <section className="mx-auto max-w-6xl rounded-3xl bg-white/80 p-10 shadow-2xl backdrop-blur">
        <h1 className="text-5xl font-black text-slate-900">FEAI</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-700">
          Com fé, tecnologia e inteligência artificial para criar apps, sites e sistemas SaaS completos com backend real.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="rounded-xl bg-brand-700 px-5 py-3 font-semibold text-white">Começar agora</button>
          <button className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700">Ver vídeo demo</button>
        </div>
      </section>
    </main>
  );
}
