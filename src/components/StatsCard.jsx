import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { formatPrice } from "../data/mockData";

export default function StatsCard({ label, value, change, changePercent, icon: Icon, color, delay = 0, prefix = "", suffix = "" }) {
  const isPositive = change > 0;
  const isNeutral = change === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] }}
      className="glass hover-lift p-5 relative overflow-hidden cursor-default"
      whileHover={{
        borderColor: `${color}40`,
        boxShadow: `0 8px 32px ${color}20`,
      }}
    >
      {/* BG Glow */}
      <div
        className="absolute inset-0 opacity-5 rounded-2xl"
        style={{ background: `radial-gradient(circle at top right, ${color}, transparent 70%)` }}
      />

      {/* Decorative Circle */}
      <div
        className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-10"
        style={{ background: color }}
      />

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: "#475569", letterSpacing: "0.08em" }}>
            {label}
          </p>
          <p className="text-2xl font-bold mb-2" style={{ fontFamily: "'Outfit',sans-serif", color: "#f1f5f9" }}>
            {prefix}{typeof value === "number" ? value.toLocaleString("uz-UZ") : value}{suffix}
          </p>

          {/* Change Badge */}
          {change !== undefined && (
            <div className="flex items-center gap-1.5">
              <div
                className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold"
                style={{
                  background: isNeutral
                    ? "rgba(100,116,139,0.15)"
                    : isPositive
                    ? "rgba(16,185,129,0.12)"
                    : "rgba(239,68,68,0.12)",
                  color: isNeutral ? "#94a3b8" : isPositive ? "#10b981" : "#ef4444",
                  border: `1px solid ${isNeutral ? "rgba(100,116,139,0.2)" : isPositive ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"}`,
                }}
              >
                {isNeutral ? (
                  <Minus size={10} />
                ) : isPositive ? (
                  <ArrowUpRight size={10} />
                ) : (
                  <ArrowDownRight size={10} />
                )}
                {isPositive ? "+" : ""}
                {changePercent !== undefined ? `${changePercent}%` : change}
              </div>
              <span className="text-xs" style={{ color: "#334155" }}>
                o'tgan haftadan
              </span>
            </div>
          )}
        </div>

        {/* Icon Box */}
        <motion.div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ml-3"
          style={{ background: `${color}18`, border: `1px solid ${color}30` }}
          whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
          transition={{ duration: 0.4 }}
        >
          <Icon size={22} style={{ color }} />
        </motion.div>
      </div>

      {/* Bottom Accent Line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${color}60, transparent)` }}
      />
    </motion.div>
  );
}
