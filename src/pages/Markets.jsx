import { motion } from "framer-motion";
import { useState } from "react";
import { Store, Filter } from "lucide-react";
import MarketCard from "../components/MarketCard";
import VarietyTabs from "../components/VarietyTabs";

export default function Markets({ data }) {
  const { markets, prices } = data;
  const [selectedVariety, setSelectedVariety] = useState("alocha");
  const [filter, setFilter] = useState("all");

  const filtered = markets.filter((m) => {
    if (filter === "open") return m.isOpen;
    if (filter === "closed") return !m.isOpen;
    return true;
  });

  return (
    <div className="p-6 space-y-6" style={{ position: "relative", zIndex: 1 }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-1">
          <Store size={18} style={{ color: "#ff9800" }} />
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#475569" }}>
            Bozor Monitoringi
          </span>
        </div>
        <h1
          className="text-2xl font-bold mb-4"
          style={{
            fontFamily: "'Outfit',sans-serif",
            background: "linear-gradient(135deg, #ff9800, #fbbf24)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          O'zbekiston Bozorlari
        </h1>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <VarietyTabs selected={selectedVariety} onSelect={setSelectedVariety} prices={prices} />
          <div className="flex items-center gap-1 ml-auto">
            <Filter size={13} style={{ color: "#475569" }} />
            {["all", "open", "closed"].map((f) => (
              <motion.button
                key={f}
                onClick={() => setFilter(f)}
                whileTap={{ scale: 0.96 }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                style={{
                  background: filter === f ? "linear-gradient(135deg,#ff9800,#fbbf24)" : "rgba(255,255,255,0.04)",
                  color: filter === f ? "#0a0f1e" : "#64748b",
                  border: filter === f ? "none" : "1px solid rgba(255,255,255,0.06)",
                  fontFamily: "'Inter',sans-serif",
                }}
              >
                {f === "all" ? "Hammasi" : f === "open" ? "Ochiq" : "Yopiq"}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Summary Row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Jami Bozorlar", value: markets.length, color: "#ff9800" },
          { label: "Ochiq", value: markets.filter((m) => m.isOpen).length, color: "#10b981" },
          { label: "Yopiq", value: markets.filter((m) => !m.isOpen).length, color: "#ef4444" },
        ].map((s) => (
          <div
            key={s.label}
            className="glass p-4 text-center rounded-2xl"
          >
            <p className="text-2xl font-bold mb-1" style={{ color: s.color, fontFamily: "'Outfit',sans-serif" }}>
              {s.value}
            </p>
            <p className="text-xs" style={{ color: "#475569" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Markets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((market, i) => (
          <MarketCard
            key={market.id}
            market={market}
            selectedVariety={selectedVariety}
            delay={i * 0.06}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="text-5xl mb-4">🏪</span>
          <p className="text-lg font-medium" style={{ color: "#475569" }}>
            Bozorlar topilmadi
          </p>
        </div>
      )}
    </div>
  );
}
