export function App() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 p-8">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />

      <div className="relative text-center">
        <p className="mb-4 text-sm font-medium tracking-[0.3em] text-blue-600 uppercase">Welcome</p>
        <h1 className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-6xl font-bold tracking-tight text-transparent sm:text-8xl">
          Hello, World!
        </h1>
        <p className="mt-6 text-lg text-slate-500">Your first Keboola data app is up and running.</p>
      </div>

      <footer className="absolute bottom-6 flex items-center justify-center gap-2 text-xs text-slate-400 opacity-80 transition-opacity hover:opacity-100">
        <span>Powered by</span>
        <img src="/keboola-logo.svg" alt="Keboola" className="h-4 w-auto" />
      </footer>
    </main>
  );
}
