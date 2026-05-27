import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { varieties, formatPrice } from "../data/mockData";

export default function PriceTable({ prices }) {
  const [prevPrices, setPrevPrices] = useState({});
  const [flashing, setFlashing] = useState({});

  useEffect(() => {
    if (Object.keys(prevPrices).length > 0) {
      const newFlashing = {};
      Object.keys(prices).forEach((key) => {
        if (prevPrices[key] && prices[key].price !== prevPrices[key]) {
          newFlashing[key] = prices[key].price > prevPrices[key] ? "up" : "down";
        }
      });
      if (Object.keys(newFlashing).length > 0) {
        setFlashing(newFlashing);
        setTimeout(() => setFlashing({}), 1200);
      }
    }
    const snapshot = {};
    Object.keys(prices).forEach((k) => { snapshot[k] = prices[k].price; });
    setPrevPrices(snapshot);
  }, [prices]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass overflow-hidden"
    >
      {/* Table Header */}
      <div
        className="px-5 py-4 border-b flex items-center justify-between"
        style={{ borderColor: "rgba(255,152,0,0.1)" }}
      >
        <h3
          className="font-bold text-sm"
          style={{ color: "#f1f5f9", fontFamily: "'Outfit',sans-serif" }}
        >
          Barcha Navlar — Joriy Narxlar
        </h3>
        <span
          className="text-xs px-2 py-0.5 rounded-full"
          style={{
            background: "rgba(16,185,129,0.1)",
            color: "#10b981",
            border: "1px solid rgba(16,185,129,0.2)",
          }}
        >
          Jonli yangilanish
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "rgba(255,255,255,0.02)" }}>
              {["Nav", "Joriy Narx", "O'zgarish", "O'zgarish %", "Eng Past", "Eng Yuqori", "O'rtacha"].map((h) => (
                <th
                  key={h}
                  className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "#334155", borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {varieties.map((variety, i) => {
              const data = prices[variety.id];
              if (!data) return null;
              const isUp = data.changePercent > 0;
              const isDown = data.changePercent < 0;
              const flash = flashing[variety.id];

              return (
                <motion.tr
                  key={variety.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  style={{
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                    background: flash
                      ? flash === "up"
                        ? "rgba(16,185,129,0.06)"
                        : "rgba(239,68,68,0.06)"
                      : "transparent",
                    transition: "background 0.4s ease",
                  }}
                >
                  {/* Variety */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{variety.emoji}</span>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>
                          {variety.name}
                        </p>
                        <p className="text-xs" style={{ color: "#334155" }}>
                          {variety.season}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Price */}
                  <td className="px-5 py-4">
                    <motion.span
                      key={data.price}
                      initial={{ scale: 1.08 }}
                      animate={{ scale: 1 }}
                      className="font-bold text-sm"
                      style={{
                        color: variety.color,
                        fontFamily: "'Outfit',sans-serif",
                      }}
                    >
                      {data.price.toLocaleString("uz-UZ")} so'm
                    </motion.span>
                  </td>

                  {/* Absolute Change */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      {isUp ? (
                        <ArrowUpRight size={13} style={{ color: "#10b981" }} />
                      ) : isDown ? (
                        <ArrowDownRight size={13} style={{ color: "#ef4444" }} />
                      ) : (
                        <Minus size={13} style={{ color: "#64748b" }} />
                      )}
                      <span
                        className="text-sm font-semibold"
                        style={{ color: isUp ? "#10b981" : isDown ? "#ef4444" : "#64748b" }}
                      >
                        {isUp ? "+" : ""}
                        {data.change?.toLocaleString("uz-UZ")}
                      </span>
                    </div>
                  </td>

                  {/* Percent */}
                  <td className="px-5 py-4">
                    <span
                      className={isUp ? "price-up" : isDown ? "price-down" : ""}
                      style={
                        !isUp && !isDown
                          ? {
                              color: "#64748b",
                              background: "rgba(100,116,139,0.1)",
                              border: "1px solid rgba(100,116,139,0.2)",
                              padding: "2px 8px",
                              borderRadius: 6,
                              fontSize: 12,
                              fontWeight: 600,
                            }
                          : {}
                      }
                    >
                      {isUp ? "+" : ""}
                      {data.changePercent}%
                    </span>
                  </td>

                  {/* Min */}
                  <td className="px-5 py-4 text-sm" style={{ color: "#ef4444" }}>
                    {data.min?.toLocaleString("uz-UZ")}
                  </td>

                  {/* Max */}
                  <td className="px-5 py-4 text-sm" style={{ color: "#10b981" }}>
                    {data.max?.toLocaleString("uz-UZ")}
                  </td>

                  {/* Avg */}
                  <td className="px-5 py-4 text-sm" style={{ color: "#94a3b8" }}>
                    {data.avg?.toLocaleString("uz-UZ")}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
