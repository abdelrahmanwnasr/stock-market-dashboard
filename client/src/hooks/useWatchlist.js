import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "stock-dashboard-watchlist";

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function useWatchlist() {
  const [symbols, setSymbols] = useState(readStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(symbols));
  }, [symbols]);

  const add = useCallback((symbol) => {
    const s = symbol.toUpperCase();
    setSymbols((prev) => (prev.includes(s) ? prev : [...prev, s]));
  }, []);

  const remove = useCallback((symbol) => {
    const s = symbol.toUpperCase();
    setSymbols((prev) => prev.filter((x) => x !== s));
  }, []);

  const has = useCallback(
    (symbol) => symbols.includes(symbol.toUpperCase()),
    [symbols]
  );

  return { symbols, add, remove, has };
}
