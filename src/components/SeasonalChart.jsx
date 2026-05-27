import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { seasonalForecast, varieties } from "../data/mockData";
import { Sun, Calendar } from "lucide-react";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p className="text-xs font-semibold mb-2" style={{ color: "#94a3b8" }}>
        {label}
      </p>
      {payload.map((p) => {
        const variety = varieties.find((v) => v.id === p.dataKey);
        if (!p.value) return null;
        return (
          <div key={p.dataKey} className="flex items-center gap-2 mb-1">
            <span>{variety?.emoji}</span>
            <span className="text-xs font-bold" style={{ color: p.stroke }}>
              {p.value?.toLocaleString("uz-UZ")} so'm
            </span>
          </div>
        );
      })}
    </div>
  );
}

const COLORS = {
  alocha: "#ff9800",
  oqpar: "#fef08a",
  subhoni: "#fb923c",
  skoro: "#facc15",
};

export default function SeasonalChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass p-6"
    >
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <Sun size={16} style={{ color: "#fbbf24" }} />
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "#475569" }}
          >
            Mavsumiy Prognoz
          </span>
        </div>
        <div
          className="flex items-center gap-1.5 text-xs px-2 py-1 rounded-lg"
          style={{
            background: "rgba(251,191,36,0.08)",
            border: "1px solid rgba(251,191,36,0.15)",
            color: "#fbbf24",
          }}
        >
          <Calendar size={11} />
          2025 Yoz
        </div>
      </div>
      <h3
        className="text-lg font-bold mb-5"
        style={{
          fontFamily: "'Outfit',sans-serif",
          background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        May — Sentabr Bashorat
      </h3>

      <div style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={seasonalForecast} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.04)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fill: "#475569", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#475569", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
              width={35}
            />
            <Tooltip content={<CustomTooltip />} />
            {Object.entries(COLORS).map(([key, color]) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={color}
                strokeWidth={2}
                dot={{ fill: color, r: 3, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: color, stroke: "#0a0f1e", strokeWidth: 2 }}
                connectNulls={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Labels */}
      <div className="flex items-center justify-between mt-4 px-2">
        {seasonalForecast.map((s) => (
          <div key={s.month} className="text-center">
            <p
              className="text-xs px-2 py-0.5 rounded-lg"
              style={{
                background: "rgba(251,191,36,0.08)",
                color: "#64748b",
                fontSize: "10px",
              }}
            >
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
