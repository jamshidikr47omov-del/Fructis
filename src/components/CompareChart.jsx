import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  Legend,
} from "recharts";
import { weeklyComparison, varieties } from "../data/mockData";
import { BarChart3 } from "lucide-react";

function CustomLegend({ payload }) {
  return (
    <div className="flex items-center justify-center gap-4 mt-2 flex-wrap">
      {payload?.map((entry) => {
        const variety = varieties.find((v) => v.id === entry.dataKey);
        return (
          <div key={entry.dataKey} className="flex items-center gap-1.5">
            <span className="text-sm">{variety?.emoji}</span>
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: entry.color }}
            />
            <span className="text-xs" style={{ color: "#64748b" }}>
              {variety?.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p className="text-xs font-semibold mb-2" style={{ color: "#94a3b8" }}>
        {label}
      </p>
      {payload.map((p) => {
        const variety = varieties.find((v) => v.id === p.dataKey);
        return (
          <div key={p.dataKey} className="flex items-center gap-2 mb-1">
            <span>{variety?.emoji}</span>
            <span className="text-xs" style={{ color: "#64748b" }}>
              {variety?.name}:
            </span>
            <span className="text-xs font-bold" style={{ color: p.fill }}>
              {p.value?.toLocaleString("uz-UZ")} so'm
            </span>
          </div>
        );
      })}
    </div>
  );
}

const VARIETY_COLORS = {
  alocha: "#ff9800",
  oqpar: "#fef08a",
  subhoni: "#fb923c",
  skoro: "#facc15",
};

export default function CompareChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass p-6"
    >
      <div className="flex items-center gap-2 mb-1">
        <BarChart3 size={16} style={{ color: "#8b5cf6" }} />
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#475569" }}>
          Haftalik Taqqoslash
        </span>
      </div>
      <h3
        className="text-lg font-bold mb-5"
        style={{
          fontFamily: "'Outfit',sans-serif",
          background: "linear-gradient(135deg, #8b5cf6, #a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        Barcha Navlar — 7 Kun
      </h3>

      <div style={{ height: 240 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyComparison} barCategoryGap="30%" barGap={2}>
            <XAxis
              dataKey="day"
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
            <Legend content={<CustomLegend />} />
            {Object.entries(VARIETY_COLORS).map(([key, color]) => (
              <Bar key={key} dataKey={key} fill={color} radius={[4, 4, 0, 0]} fillOpacity={0.85} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
