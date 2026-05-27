import { motion, AnimatePresence } from "framer-motion";
import { Bell, TrendingUp, TrendingDown, AlertTriangle, Info, X, Check } from "lucide-react";
import { useState } from "react";
import { varieties } from "../data/mockData";

function NotifIcon({ type }) {
  if (type === "price_drop") return <TrendingDown size={15} style={{ color: "#ef4444" }} />;
  if (type === "price_rise") return <TrendingUp size={15} style={{ color: "#10b981" }} />;
  if (type === "market_alert") return <AlertTriangle size={15} style={{ color: "#fbbf24" }} />;
  return <Info size={15} style={{ color: "#3b82f6" }} />;
}

const typeBg = {
  price_drop: { bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.2)" },
  price_rise: { bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.2)" },
  market_alert: { bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.2)" },
  info: { bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)" },
};

export default function NotificationPanel({ notifications, onClose, onMarkAllRead }) {
  const [dismissed, setDismissed] = useState([]);

  const visible = notifications.filter((n) => !dismissed.includes(n.id));

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      className="glass absolute top-16 right-4 z-50"
      style={{ width: 360, maxHeight: 520, overflow: "hidden", display: "flex", flexDirection: "column" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between p-4 border-b"
        style={{ borderColor: "rgba(255,152,0,0.12)" }}
      >
        <div className="flex items-center gap-2">
          <Bell size={16} style={{ color: "#ff9800" }} />
          <span className="font-semibold text-sm" style={{ color: "#f1f5f9" }}>
            Bildirishnomalar
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-bold"
            style={{ background: "rgba(239,68,68,0.15)", color: "#ef4444" }}
          >
            {visible.filter((n) => !n.read).length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            onClick={onMarkAllRead}
            className="text-xs px-2 py-1 rounded-lg cursor-pointer"
            style={{
              background: "rgba(16,185,129,0.08)",
              color: "#10b981",
              border: "1px solid rgba(16,185,129,0.2)",
              fontFamily: "'Inter',sans-serif",
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Check size={11} className="inline mr-1" />
            Barchasini o'qi
          </motion.button>
          <motion.button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <X size={13} style={{ color: "#64748b" }} />
          </motion.button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="overflow-y-auto flex-1 p-3 space-y-2">
        <AnimatePresence>
          {visible.map((n, i) => {
            const style = typeBg[n.type] || typeBg.info;
            const variety = varieties.find((v) => v.id === n.variety);
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-3 rounded-xl relative"
                style={{
                  background: style.bg,
                  border: `1px solid ${style.border}`,
                  opacity: n.read ? 0.65 : 1,
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    <NotifIcon type={n.type} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-xs font-semibold" style={{ color: "#e2e8f0" }}>
                        {n.title}
                      </p>
                      {!n.read && (
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: "#ef4444" }}
                        />
                      )}
                      {variety && (
                        <span className="text-xs">{variety.emoji}</span>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "#64748b" }}>
                      {n.message}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs" style={{ color: "#334155" }}>
                        {n.time}
                      </span>
                      {n.change !== null && (
                        <span
                          className="text-xs font-bold px-1.5 py-0.5 rounded"
                          style={{
                            background: n.change > 0 ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
                            color: n.change > 0 ? "#10b981" : "#ef4444",
                          }}
                        >
                          {n.change > 0 ? "+" : ""}
                          {n.change}%
                        </span>
                      )}
                    </div>
                  </div>
                  <motion.button
                    onClick={() => setDismissed((prev) => [...prev, n.id])}
                    className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center cursor-pointer"
                    style={{ background: "transparent" }}
                    whileHover={{ background: "rgba(255,255,255,0.08) " }}
                  >
                    <X size={11} style={{ color: "#475569" }} />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {visible.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <span className="text-4xl mb-3">🔕</span>
            <p className="text-sm font-medium" style={{ color: "#475569" }}>
              Bildirishnomalar yo'q
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
