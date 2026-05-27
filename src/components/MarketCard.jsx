import { motion } from "framer-motion";
import { MapPin, TrendingUp, TrendingDown, Minus, Star, Users, Package } from "lucide-react";
import { varieties } from "../data/mockData";

function TrendIcon({ trend }) {
  if (trend === "up") return <TrendingUp size={13} style={{ color: "#10b981" }} />;
  if (trend === "down") return <TrendingDown size={13} style={{ color: "#ef4444" }} />;
  return <Minus size={13} style={{ color: "#64748b" }} />;
}

export default function MarketCard({ market, selectedVariety, delay = 0 }) {
  const variety = varieties.find((v) => v.id === selectedVariety);
  const price = market.prices[selectedVariety];
  const color = variety?.color || "#ff9800";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.4, 0, 0.2, 1] }}
      className="glass hover-lift p-5 relative overflow-hidden cursor-pointer"
      whileHover={{
        borderColor: `${color}40`,
        boxShadow: `0 8px 32px ${color}15`,
      }}
    >
      {/* Top Gradient Accent */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background: market.isOpen
            ? "linear-gradient(90deg, transparent, #10b981, transparent)"
            : "linear-gradient(90deg, transparent, #ef4444, transparent)",
        }}
      />

      {/* Header Row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <MapPin size={13} style={{ color }} />
            <span className="text-xs font-medium" style={{ color: "#475569" }}>
              {market.region}
            </span>
          </div>
          <h3
            className="font-bold text-base"
            style={{ color: "#f1f5f9", fontFamily: "'Outfit',sans-serif" }}
          >
            {market.name}
          </h3>
        </div>
        <span className={market.isOpen ? "status-open" : "status-closed"}>
          {market.isOpen ? "Ochiq" : "Yopiq"}
        </span>
      </div>

      {/* Price Display */}
      <div
        className="p-4 rounded-xl mb-4 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${color}10, ${color}05)`,
          border: `1px solid ${color}20`,
        }}
      >
        <p className="text-xs mb-1" style={{ color: "#475569" }}>
          {variety?.nameUz} narxi
        </p>
        <div className="flex items-end justify-between">
          <span
            className="text-xl font-bold"
            style={{ color, fontFamily: "'Outfit',sans-serif" }}
          >
            {price?.toLocaleString("uz-UZ")}
            <span className="text-sm ml-1 font-medium" style={{ color: "#64748b" }}>
              so'm/kg
            </span>
          </span>
          <div className="flex items-center gap-1">
            <TrendIcon trend={market.trend} />
            <span
              className="text-xs font-medium"
              style={{
                color:
                  market.trend === "up"
                    ? "#10b981"
                    : market.trend === "down"
                    ? "#ef4444"
                    : "#64748b",
              }}
            >
              {market.trend === "up" ? "Oshyapti" : market.trend === "down" ? "Tushyapti" : "Barqaror"}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col items-center">
          <Star size={12} style={{ color: "#fbbf24", marginBottom: 4 }} />
          <span className="text-xs font-bold" style={{ color: "#f1f5f9" }}>
            {market.rating}
          </span>
          <span className="text-xs" style={{ color: "#334155" }}>
            Reyting
          </span>
        </div>
        <div className="flex flex-col items-center">
          <Users size={12} style={{ color: "#8b5cf6", marginBottom: 4 }} />
          <span className="text-xs font-bold" style={{ color: "#f1f5f9" }}>
            {market.sellers}
          </span>
          <span className="text-xs" style={{ color: "#334155" }}>
            Sotuvchi
          </span>
        </div>
        <div className="flex flex-col items-center">
          <Package size={12} style={{ color: "#3b82f6", marginBottom: 4 }} />
          <span className="text-xs font-bold" style={{ color: "#f1f5f9" }}>
            {market.volume}
          </span>
          <span className="text-xs" style={{ color: "#334155" }}>
            Hajm
          </span>
        </div>
      </div>

      {/* Type Badge */}
      <div
        className="absolute top-4 right-16 text-xs px-2 py-0.5 rounded-md font-medium hidden"
        style={{
          background: "rgba(139,92,246,0.1)",
          color: "#8b5cf6",
          border: "1px solid rgba(139,92,246,0.2)",
        }}
      >
        {market.type}
      </div>
    </motion.div>
  );
}
