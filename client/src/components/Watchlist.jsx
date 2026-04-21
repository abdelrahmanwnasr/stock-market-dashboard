import { useEffect, useState } from "react";
import { fetchStock, getErrorMessage } from "../services/api.js";

function WatchlistRow({ symbol, onSelect, onRemove, active }) {
  const [quote, setQuote] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchStock(symbol);
        if (!cancelled) {
          setQuote(data);
          setErr("");
        }
      } catch (e) {
        if (!cancelled) {
          setQuote(null);
          setErr(getErrorMessage(e));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [symbol]);

  const pct = quote?.changePercent;
  const up = pct != null && pct >= 0;

  return (
    <div
      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition ${
        active
          ? "border-sky-500/50 bg-sky-950/40"
          : "border-slate-700/80 bg-slate-900/40 hover:border-slate-600"
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(symbol)}
        className="min-w-0 flex-1 text-left"
      >
        <div className="font-mono font-semibold text-slate-100">{symbol}</div>
        {quote ? (
          <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
            <span className="text-slate-200">
              ${quote.price?.toFixed(2) ?? "—"}
            </span>
            <span className={up ? "text-emerald-400" : "text-rose-400"}>
              {pct != null
                ? `${up ? "+" : ""}${pct.toFixed(2)}%`
                : err || "—"}
            </span>
          </div>
        ) : (
          <div className="text-xs text-slate-500">
            {err || "Loading…"}
          </div>
        )}
      </button>
      <button
        type="button"
        onClick={() => onRemove(symbol)}
        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-800 hover:text-rose-400"
        aria-label={`Remove ${symbol}`}
      >
        ✕
      </button>
    </div>
  );
}

export function Watchlist({
  symbols,
  onRemove,
  onSelect,
  activeSymbol,
  onAddCurrent,
  currentSymbol,
  hasCurrent,
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-4 shadow-card">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-display text-sm font-semibold tracking-wide text-slate-300">
          Watchlist
        </h2>
        {currentSymbol && !hasCurrent ? (
          <button
            type="button"
            onClick={onAddCurrent}
            className="rounded-lg bg-slate-800 px-2 py-1 text-xs font-medium text-sky-300 transition hover:bg-slate-700"
          >
            + Add
          </button>
        ) : null}
      </div>
      {!symbols.length ? (
        <p className="text-sm text-slate-500">
          Save tickers you follow. They persist in this browser.
        </p>
      ) : (
        <div className="flex flex-col gap-2 overflow-y-auto">
          {symbols.map((s) => (
            <WatchlistRow
              key={s}
              symbol={s}
              onSelect={onSelect}
              onRemove={onRemove}
              active={s === activeSymbol}
            />
          ))}
        </div>
      )}
    </div>
  );
}
