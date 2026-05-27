import { motion, AnimatePresence } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { useState } from "react";
import { varieties, formatPrice } from "../data/mockData";

const RANGES = [
  { label: "7 kun", days: 7 },
  { label: "14 kun", days: 14 },
  { label: "30 kun", days: 30 },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p className="text-xs mb-1" style={{ color: "#64748b" }}>
        {label}
      </p>
      <p className="text-lg font-bold" style={{ color: "#ff9800", fontFamily: "'Outfit',sans-serif" }}>
        {payload[0].value.toLocaleString("uz-UZ")} so'm
      </p>
      <p className="text-xs" style={{ color: "#475569" }}>
        Hajm: {payload[0].payload?.volume} kg
      </p>
    </div>
  );
}

export default function PriceChart({ history, selectedVariety, isLoading }) {
  const [range, setRange] = useState(30);
  const variety = varieties.find((v) => v.id === selectedVariety);
  const color = variety?.color || "#ff9800";
  const secondaryColor = variety?.secondaryColor || "#fbbf24";

  const data = history?.slice(-range) || [];
  const prices = data.map((d) => d.price);
  const maxPrice = Math.max(...prices);
  const minPrice = Math.min(...prices);
  const avgPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
  const currentPrice = prices[prices.length - 1];
  const startPrice = prices[0];
  const totalChange = currentPrice - startPrice;
  const totalChangePct = ((totalChange / startPrice) * 100).toFixed(1);
  const isUp = totalChange >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass p-6 relative overflow-hidden"
    >
      {/* BG Decoration */}
      <div
        className="absolute top-0 right-0 w-64 h-64 opacity-5 rounded-full"
        style={{
          background: `radial-gradient(circle, ${color}, transparent)`,
          transform: "translate(30%, -30%)",
        }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-6 relative">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Activity size={16} style={{ color }} />
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "#475569" }}
            >
              Narx Tendensiyasi
            </span>
          </div>
          <h2
            className="text-xl font-bold"
            style={{
              fontFamily: "'Outfit',sans-serif",
              background: `linear-gradient(135deg, ${color}, ${secondaryColor})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {variety?.nameUz || "O'rik"}
          </h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-2xl font-bold" style={{ color: "#f1f5f9", fontFamily: "'Outfit',sans-serif" }}>
              {currentPrice?.toLocaleString("uz-UZ")} so'm
            </span>
            <span
              className="flex items-center gap-1 text-sm font-semibold px-2 py-0.5 rounded-lg"
              style={{
                background: isUp ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)",
                color: isUp ? "#10b981" : "#ef4444",
                border: `1px solid ${isUp ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"}`,
              }}
            >
              {isUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              {isUp ? "+" : ""}{totalChangePct}%
            </span>
          </div>
        </div>

        {/* Range Selector */}
        <div
          className="flex gap-1 p-1 rounded-xl"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          {RANGES.map((r) => (
            <motion.button
              key={r.days}
              onClick={() => setRange(r.days)}
              whileTap={{ scale: 0.96 }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
              style={{
                background: range === r.days ? `linear-gradient(135deg,${color},${secondaryColor})` : "transparent",
                color: range === r.days ? "#0a0f1e" : "#64748b",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Inter',sans-serif",
              }}
            >
              {r.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Mini Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "MAX", value: maxPrice, color: "#10b981" },
          { label: "O'RTA", value: avgPrice, color: color },
          { label: "MIN", value: minPrice, color: "#ef4444" },
        ].map((s) => (
          <div
            key={s.label}
            className="text-center p-3 rounded-xl"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <p className="text-xs mb-1" style={{ color: "#475569" }}>
              {s.label}
            </p>
            <p className="font-bold text-sm" style={{ color: s.color, fontFamily: "'Outfit',sans-serif" }}>
              {s.value?.toLocaleString("uz-UZ")}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-64 rounded-xl shimmer"
          />
        ) : (
          <motion.div
            key="chart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{ height: 260 }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id={`gradient-${selectedVariety}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#475569", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  interval={Math.floor(data.length / 6)}
                />
                <YAxis
                  tick={{ fill: "#475569", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
                  width={40}
                />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine
                  y={avgPrice}
                  stroke={color}
                  strokeDasharray="4 4"
                  strokeOpacity={0.4}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke={color}
                  strokeWidth={2.5}
                  fill={`url(#gradient-${selectedVariety})`}
                  dot={false}
                  activeDot={{
                    r: 5,
                    fill: color,
                    stroke: "#0a0f1e",
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
