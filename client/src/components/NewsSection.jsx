import { LoadingSpinner } from "./LoadingSpinner.jsx";

export function NewsSection({ articles, loading }) {
  if (loading) {
    return <LoadingSpinner label="Loading news…" />;
  }

  if (!articles?.length) {
    return (
      <p className="py-6 text-center text-sm text-slate-500">
        No news available for this symbol.
      </p>
    );
  }

  return (
    <ul className="max-h-80 space-y-3 overflow-y-auto pr-1">
      {articles.map((a, i) => (
        <li key={`${a.url}-${i}`}>
          <a
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-transparent bg-slate-900/50 px-3 py-2.5 transition hover:border-slate-600 hover:bg-slate-800/80"
          >
            <p className="text-sm font-medium text-slate-100 group-hover:text-sky-300">
              {a.title}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="rounded-md bg-slate-800 px-1.5 py-0.5 font-medium text-slate-300">
                {a.source || "News"}
              </span>
              {a.datetime ? (
                <time dateTime={new Date(a.datetime).toISOString()}>
                  {new Date(a.datetime).toLocaleString()}
                </time>
              ) : null}
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
