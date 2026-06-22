export function resolveApiBaseUrl(apiBaseUrl?: string) {
  return apiBaseUrl || 'http://localhost:8080';
}

function App() {
  const apiBaseUrl = resolveApiBaseUrl(import.meta.env.VITE_API_BASE_URL);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-50">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-brand-100">
          Task 0
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">
          Todolist Web
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
          React, TypeScript, Vite, TailwindCSS, Vitest 기반의 최소 웹 스캐폴딩입니다.
        </p>
        <div className="mt-8 rounded-2xl border border-brand-500/30 bg-brand-500/10 p-4 text-sm text-brand-50">
          <span className="font-semibold">API Base URL</span>: {apiBaseUrl}
        </div>
      </div>
    </main>
  );
}

export default App;
