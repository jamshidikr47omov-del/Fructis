import { motion } from "framer-motion";
import { TrendingUp, BarChart3, Activity } from "lucide-react";
import PriceChart from "../components/PriceChart";
import SeasonalChart from "../components/SeasonalChart";
import CompareChart from "../components/CompareChart";
import PriceTable from "../components/PriceTable";
import VarietyTabs from "../components/VarietyTabs";
import { useState } from "react";

export default function Analytics({ data }) {
  const { prices, history, isLoading } = data;
  const [selectedVariety, setSelectedVariety] = useState("alocha");

  return (
    <div className="p-6 space-y-6" style={{ position: "relative", zIndex: 1 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp size={18} style={{ color: "#ff9800" }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#475569" }}>
              Tahlil Markazi
            </span>
          </div>
          <h1
            className="text-2xl font-bold"
            style={{
              fontFamily: "'Outfit',sans-serif",
              background: "linear-gradient(135deg, #ff9800, #fbbf24)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Narx Tendensiyasi Tahlili
          </h1>
        </div>
        <div className="glass-light px-4 py-2 rounded-xl">
          <VarietyTabs selected={selectedVariety} onSelect={setSelectedVariety} prices={prices} />
        </div>
      </motion.div>

      {/* Main Chart */}
      <PriceChart history={history} selectedVariety={selectedVariety} isLoading={isLoading} />

      {/* Compare + Seasonal */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <CompareChart />
        <SeasonalChart />
      </div>

      {/* Full Table */}
      <PriceTable prices={prices} />
    </div>
  );
}
