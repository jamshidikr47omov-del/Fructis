import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package, TrendingUp, Store, Users,
  ArrowUpRight, ArrowDownRight, Download
} from "lucide-react";
import StatsCard from "../components/StatsCard";
import PriceChart from "../components/PriceChart";
import VarietyTabs from "../components/VarietyTabs";
import MarketCard from "../components/MarketCard";
import PriceTable from "../components/PriceTable";
import CompareChart from "../components/CompareChart";
import SeasonalChart from "../components/SeasonalChart";
import { varieties } from "../data/mockData";
import { exportToCSV } from "../utils/exportUtils";

export default function Dashboard({ data }) {
  const { prices, history, markets, stats, isLoading } = data;
  const [selectedVariety, setSelectedVariety] = useState("alocha");
  const variety = varieties.find((v) => v.id === selectedVariety);
  const current = prices[selectedVariety];

  const handleExport = () => {
    const exportData = markets.map(m => ({
      Bozor: m.name,
      Shahar: m.city,
      Region: m.region,
      Holati: m.isOpen ? "Ochiq" : "Yopiq",
      Alocha: m.prices.alocha,
      OqPar: m.prices.oqpar,
      Subhoni: m.prices.subhoni,
      Sotuvchilar: m.sellers
    }));
    exportToCSV(exportData, "bozorlar_narxi");
  };

  return (
    <div className="p-6 space-y-6" style={{ position: "relative", zIndex: 1 }}>
      
      {/* Page Title & Actions */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-xs font-bold text-[#475569] uppercase tracking-widest">Xush Kelibsiz!</h2>
          <h1 className="text-2xl font-bold text-[#f1f5f9] font-outfit">Bozorlar Dayjesti</h1>
        </div>
        <motion.button
          onClick={handleExport}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl glass-light border border-white/5 text-xs font-bold text-[#94a3b8] hover:text-[#ff9800] transition-colors"
        >
          <Download size={14} />
          Export CSV
        </motion.button>
      </div>

      {/* ===== HERO PRICE CARD ===== */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-apricot p-6 relative overflow-hidden"
        style={{ borderRadius: 20 }}
      >
        {/* Decorative glow */}
        <div
          className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-20"
          style={{ background: `radial-gradient(circle, ${variety?.color}, transparent)` }}
        />
        <div
          className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-10"
          style={{ background: `radial-gradient(circle, ${variety?.secondaryColor}, transparent)` }}
        />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl animate-float">{variety?.emoji}</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#64748b" }}>
                  Tanlangan Nav
                </p>
                <h2
                  className="text-xl font-bold"
                  style={{
                    fontFamily: "'Outfit',sans-serif",
                    background: `linear-gradient(135deg, ${variety?.color}, ${variety?.secondaryColor})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {variety?.nameUz}
                </h2>
              </div>
            </div>

            <div className="flex items-end gap-4">
              <motion.span
                key={current?.price}
                initial={{ scale: 1.05, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-4xl font-bold"
                style={{
                  fontFamily: "'Outfit',sans-serif",
                  color: "#f1f5f9",
                  textShadow: `0 0 30px ${variety?.color}60`,
                }}
              >
                {current?.price?.toLocaleString("uz-UZ")}
              </motion.span>
              <span className="text-lg mb-1" style={{ color: "#475569" }}>so'm/kg</span>
              <motion.div
                key={current?.changePercent}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold mb-1"
                style={{
                  background: current?.changePercent >= 0
                    ? "rgba(16,185,129,0.12)"
                    : "rgba(239,68,68,0.12)",
                  border: `1px solid ${current?.changePercent >= 0 ? "rgba(16,185,129,0.25)" : "rgba(239,68,68,0.25)"}`,
                  color: current?.changePercent >= 0 ? "#10b981" : "#ef4444",
                }}
              >
                {current?.changePercent >= 0
                  ? <ArrowUpRight size={15} />
                  : <ArrowDownRight size={15} />}
                {current?.changePercent >= 0 ? "+" : ""}
                {current?.changePercent}%
              </motion.div>
            </div>
            <p className="text-xs mt-2" style={{ color: "#334155" }}>
              📅 Mavsum: {variety?.season} &nbsp;|&nbsp; 📦 {variety?.description}
            </p>
          </div>

          {/* Right — Quick Stats */}
          <div className="grid grid-cols-3 gap-3 md:min-w-72">
            {[
              { label: "Eng Past", value: current?.min, color: "#ef4444" },
              { label: "O'rtacha", value: current?.avg, color: variety?.color },
              { label: "Eng Yuqori", value: current?.max, color: "#10b981" },
            ].map((s) => (
              <div
                key={s.label}
                className="text-center p-3 rounded-xl"
                style={{
                  background: "rgba(0,0,0,0.25)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p className="text-xs mb-1" style={{ color: "#334155" }}>{s.label}</p>
                <p
                  className="font-bold text-sm"
                  style={{ color: s.color, fontFamily: "'Outfit',sans-serif" }}
                >
                  {s.value?.toLocaleString("uz-UZ")}
                </p>
                <p className="text-xs" style={{ color: "#1e293b" }}>so'm</p>
              </div>
            ))}
          </div>
        </div>

        {/* Variety Tabs */}
        <div className="mt-5 pt-4" style={{ borderTop: "1px solid rgba(255,152,0,0.1)" }}>
          <VarietyTabs
            selected={selectedVariety}
            onSelect={setSelectedVariety}
            prices={prices}
          />
        </div>
      </motion.div>

      {/* ===== STATS CARDS ===== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          label="Kunlik Hajm"
          value={stats.totalVolume}
          change={stats.totalVolumeChange}
          changePercent={stats.totalVolumeChange}
          icon={Package}
          color="#ff9800"
          delay={0.05}
        />
        <StatsCard
          label="O'rtacha Narx"
          value={stats.avgMarketPrice}
          change={stats.avgPriceChange}
          changePercent={stats.avgPriceChange}
          icon={TrendingUp}
          color="#10b981"
          suffix=" so'm"
          delay={0.1}
        />
        <StatsCard
          label="Faol Bozorlar"
          value={`${stats.activeMarkets}/${stats.totalMarkets}`}
          icon={Store}
          color="#8b5cf6"
          delay={0.15}
        />
        <StatsCard
          label="Sotuvchilar"
          value={stats.activeSellers}
          change={stats.activeSellersChange}
          changePercent={stats.activeSellersChange}
          icon={Users}
          color="#3b82f6"
          delay={0.2}
        />
      </div>

      {/* ===== CHART + COMPARE ===== */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <PriceChart
            history={history}
            selectedVariety={selectedVariety}
            isLoading={isLoading}
          />
        </div>
        <div className="flex flex-col gap-6">
          <CompareChart />
        </div>
      </div>

      {/* ===== SEASONAL + PRICE TABLE ===== */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SeasonalChart />
        <PriceTable prices={prices} />
      </div>

      {/* ===== MARKETS GRID ===== */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2
            className="text-lg font-bold"
            style={{
              fontFamily: "'Outfit',sans-serif",
              background: "linear-gradient(135deg, #ff9800, #fbbf24)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            🏪 Bozorlar Holati
          </h2>
          <span className="text-xs px-3 py-1.5 rounded-xl" style={{
            background: "rgba(255,152,0,0.08)",
            border: "1px solid rgba(255,152,0,0.15)",
            color: "#ff9800",
          }}>
            {markets.filter((m) => m.isOpen).length} ta ochiq
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {markets.map((market, i) => (
            <MarketCard
              key={market.id}
              market={market}
              selectedVariety={selectedVariety}
              delay={i * 0.07}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
