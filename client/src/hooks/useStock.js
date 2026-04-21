import { useCallback, useEffect, useState } from "react";
import {
  fetchHistory,
  fetchNews,
  fetchStock,
  getErrorMessage,
} from "../services/api.js";

const RANGES = ["1D", "1W", "1M", "1Y"];

export function useStock() {
  const [symbol, setSymbol] = useState("");
  const [range, setRange] = useState("1M");
  const [stock, setStock] = useState(null);
  const [history, setHistory] = useState(null);
  const [news, setNews] = useState(null);
  const [loadingStock, setLoadingStock] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [loadingNews, setLoadingNews] = useState(false);
  const [error, setError] = useState("");

  const loadStock = useCallback(async (sym) => {
    setLoadingStock(true);
    setError("");
    try {
      const data = await fetchStock(sym);
      setStock(data);
    } catch (e) {
      setStock(null);
      setError(getErrorMessage(e));
    } finally {
      setLoadingStock(false);
    }
  }, []);

  const loadHistory = useCallback(async (sym, r) => {
    setLoadingHistory(true);
    try {
      const data = await fetchHistory(sym, r);
      setHistory(data);
    } catch {
      setHistory(null);
    } finally {
      setLoadingHistory(false);
    }
  }, []);

  const loadNews = useCallback(async (sym) => {
    setLoadingNews(true);
    try {
      const data = await fetchNews(sym);
      setNews(data);
    } catch {
      setNews(null);
    } finally {
      setLoadingNews(false);
    }
  }, []);

  useEffect(() => {
    if (!symbol) {
      setStock(null);
      setHistory(null);
      setNews(null);
      setError("");
      return;
    }
    loadStock(symbol);
    loadNews(symbol);
  }, [symbol, loadStock, loadNews]);

  useEffect(() => {
    if (!symbol) return;
    loadHistory(symbol, range);
  }, [symbol, range, loadHistory]);

  const search = useCallback((raw) => {
    const sym = raw.trim().toUpperCase();
    setSymbol(sym);
    if (!sym) {
      setStock(null);
      setHistory(null);
      setNews(null);
      setError("");
    }
  }, []);

  return {
    symbol,
    range,
    ranges: RANGES,
    setRange,
    stock,
    history,
    news,
    loadingStock,
    loadingHistory,
    loadingNews,
    error,
    search,
  };
}
