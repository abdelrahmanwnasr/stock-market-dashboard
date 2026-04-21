export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/80 bg-slate-900/40 px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800 text-2xl">
        📊
      </div>
      <h3 className="font-display text-lg font-semibold text-slate-100">
        No stock selected
      </h3>
      <p className="mt-2 max-w-sm text-sm text-slate-400">
        Search for a ticker above to see price, chart, and news. Try{" "}
        <span className="font-mono text-sky-300">AAPL</span>,{" "}
        <span className="font-mono text-sky-300">MSFT</span>, or{" "}
        <span className="font-mono text-sky-300">GOOGL</span>.
      </p>
    </div>
  );
}
