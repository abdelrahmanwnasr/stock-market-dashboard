import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "";

const client = axios.create({
  baseURL,
  timeout: 25_000,
});

export async function fetchStock(symbol) {
  const { data } = await client.get(`/api/stock/${encodeURIComponent(symbol)}`);
  return data;
}

export async function fetchHistory(symbol, range) {
  const { data } = await client.get(
    `/api/history/${encodeURIComponent(symbol)}`,
    { params: { range } }
  );
  return data;
}

export async function fetchNews(symbol) {
  const { data } = await client.get(`/api/news/${encodeURIComponent(symbol)}`);
  return data;
}

export function getErrorMessage(err) {
  const msg = err.response?.data?.error;
  if (msg) return msg;
  if (err.code === "ECONNABORTED") return "Request timed out. Try again.";
  if (!err.response) return "Cannot reach the server. Is the API running?";
  return "Something went wrong.";
}
