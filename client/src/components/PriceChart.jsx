import { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { LoadingSpinner } from "./LoadingSpinner.jsx";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function formatLabel(ts, range) {
  const d = new Date(ts);
  if (range === "1D" || range === "1W") {
    return d.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: range === "1Y" ? "numeric" : undefined,
  });
}

export function PriceChart({ points, range, loading, symbol }) {
  const chartData = useMemo(() => {
    if (!points?.length) return null;
    const labels = points.map((p) => formatLabel(p.time, range));
    const data = points.map((p) => p.close);
    const lineColor =
      data[data.length - 1] >= data[0] ? "rgb(34, 197, 94)" : "rgb(248, 113, 113)";
    const fillRgb =
      data[data.length - 1] >= data[0]
        ? "rgba(34, 197, 94, 0.12)"
        : "rgba(248, 113, 113, 0.12)";

    return {
      labels,
      datasets: [
        {
          label: `${symbol} close`,
          data,
          borderColor: lineColor,
          backgroundColor: fillRgb,
          borderWidth: 2,
          tension: 0.25,
          fill: true,
          pointRadius: 0,
          pointHoverRadius: 4,
        },
      ],
    };
  }, [points, range, symbol]);

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 450,
        easing: "easeOutQuad",
      },
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "rgba(15, 23, 42, 0.95)",
          borderColor: "rgba(51, 65, 85, 0.8)",
          borderWidth: 1,
          titleColor: "#e2e8f0",
          bodyColor: "#cbd5e1",
          callbacks: {
            label(ctx) {
              const v = ctx.parsed.y;
              if (v == null) return "";
              return ` $${Number(v).toFixed(2)}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { color: "rgba(51, 65, 85, 0.35)" },
          ticks: {
            color: "#94a3b8",
            maxRotation: 0,
            autoSkip: true,
            maxTicksLimit: 8,
          },
        },
        y: {
          grid: { color: "rgba(51, 65, 85, 0.35)" },
          ticks: {
            color: "#94a3b8",
            callback: (val) => `$${val}`,
          },
        },
      },
    }),
    []
  );

  if (loading) {
    return <LoadingSpinner label="Loading chart…" />;
  }

  if (!chartData) {
    return (
      <p className="py-10 text-center text-sm text-slate-500">
        No chart data for this range.
      </p>
    );
  }

  return (
    <div className="h-72 w-full sm:h-80" key={`${symbol}-${range}`}>
      <Line data={chartData} options={options} />
    </div>
  );
}
