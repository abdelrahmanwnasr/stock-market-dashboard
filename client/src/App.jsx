import { Dashboard } from "./pages/Dashboard.jsx";

export default function App() {
  return (
    <div className="min-h-screen">
      <Dashboard />
      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-600">
        Data delayed / indicative. For portfolio demo only — not financial advice.
      </footer>
    </div>
  );
}
