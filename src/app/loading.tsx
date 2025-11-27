export default function Loading() {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
        <header className="flex justify-between items-center">
          <div className="h-7 w-40 rounded bg-slate-800 animate-pulse" />
          <div className="h-6 w-80 rounded bg-slate-800 animate-pulse" />
        </header>

        <ul className="space-y-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <li
              key={i}
              className="rounded-xl border border-slate-800/80 bg-slate-900/40 px-4 py-3"
            >
              <div className="mb-2 flex justify-between gap-3 text-[0.7rem]">
                <div className="h-3 w-32 rounded bg-slate-800 animate-pulse" />
                <div className="h-3 w-20 rounded bg-slate-800 animate-pulse" />
              </div>
              <div className="h-4 w-3/4 rounded bg-slate-800 animate-pulse" />
              <div className="mt-2 h-8 w-full rounded bg-slate-900 animate-pulse" />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
