import { StockSearch } from "../components/StockSearch.jsx";
import { PriceChart } from "../components/PriceChart.jsx";
import { Watchlist } from "../components/Watchlist.jsx";
import { NewsSection } from "../components/NewsSection.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { LoadingSpinner } from "../components/LoadingSpinner.jsx";
import { useStock } from "../hooks/useStock.js";
import { useWatchlist } from "../hooks/useWatchlist.js";

export function Dashboard() {
  const stock = useStock();
  const watchlist = useWatchlist();

  const hasSelection = Boolean(stock.symbol && stock.stock);
  const pct = stock.stock?.changePercent;
  const up = pct != null && pct >= 0;
  const change = stock.stock?.change;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400/90">
            Portfolio prototype
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Stock Market Dashboard
          </h1>
          <p className="mt-1 max-w-xl text-sm text-slate-400">
            Live quotes, simple history charts, and headlines — powered by Finnhub
            with Alpha Vantage fallback.
          </p>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4 shadow-card sm:p-5">
            <StockSearch
              onSearch={stock.search}
              loading={stock.loadingStock}
            />
            {stock.error ? (
              <div
                className="mt-4 rounded-xl border border-rose-500/30 bg-rose-950/30 px-4 py-3 text-sm text-rose-200"
                role="alert"
              >
                {stock.error}
              </div>
            ) : null}
          </div>

          {!stock.symbol && !stock.loadingStock ? (
            <EmptyState />
          ) : stock.loadingStock && !stock.stock ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 shadow-card">
              <LoadingSpinner label="Fetching quote…" />
            </div>
          ) : stock.symbol && !stock.stock && !stock.loadingStock ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 text-center shadow-card">
              <p className="font-mono text-sm text-slate-400">{stock.symbol}</p>
              <p className="mt-2 text-sm text-slate-500">
                No quote loaded. Adjust the symbol or try again.
              </p>
            </div>
          ) : stock.stock ? (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-card">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {stock.stock.exchange || "Equity"}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
                    {stock.stock.name}
                  </h2>
                  <p className="font-mono text-sm text-slate-400">
                    {stock.stock.symbol}
                  </p>
                  <div className="mt-4 flex flex-wrap items-end gap-3">
                    <span className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      $
                      {stock.stock.price != null
                        ? stock.stock.price.toFixed(2)
                        : "—"}
                    </span>
                    <span
                      className={`text-lg font-semibold ${
                        up ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {change != null && pct != null
                        ? `${up ? "+" : ""}${change.toFixed(2)} (${up ? "+" : ""}${pct.toFixed(2)}%)`
                        : "—"}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {!watchlist.has(stock.stock.symbol) ? (
                      <button
                        type="button"
                        onClick={() => watchlist.add(stock.stock.symbol)}
                        className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-sky-300 transition hover:bg-slate-700"
                      >
                        ★ Add to watchlist
                      </button>
                    ) : (
                      <span className="rounded-lg bg-emerald-950/50 px-3 py-1.5 text-xs font-medium text-emerald-300">
                        On watchlist
                      </span>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-card">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-slate-300">
                      Price history
                    </h3>
                    <div className="flex flex-wrap gap-1">
                      {stock.ranges.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => stock.setRange(r)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                            stock.range === r
                              ? "bg-sky-600 text-white"
                              : "bg-slate-800 text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4">
                    <PriceChart
                      points={stock.history?.points}
                      range={stock.range}
                      loading={stock.loadingHistory}
                      symbol={stock.symbol}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 shadow-card">
                <h3 className="font-display text-sm font-semibold text-slate-300">
                  Latest news
                </h3>
                <div className="mt-3">
                  <NewsSection
                    articles={stock.news?.articles}
                    loading={stock.loadingNews}
                  />
                </div>
              </div>
            </>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <Watchlist
            symbols={watchlist.symbols}
            onRemove={watchlist.remove}
            onSelect={(sym) => stock.search(sym)}
            activeSymbol={hasSelection ? stock.symbol : ""}
            currentSymbol={stock.stock?.symbol}
            hasCurrent={
              stock.stock?.symbol
                ? watchlist.has(stock.stock.symbol)
                : false
            }
            onAddCurrent={() =>
              stock.stock?.symbol && watchlist.add(stock.stock.symbol)
            }
          />
        </aside>
      </div>
    </div>
  );
}
