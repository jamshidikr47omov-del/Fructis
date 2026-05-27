import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  TrendingUp,
  ShoppingBasket,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  Leaf,
  BarChart3,
  Map,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: TrendingUp, label: "Narx Tendensiyasi", id: "analytics" },
  { icon: ShoppingBasket, label: "Bozorlar", id: "markets" },
  { icon: BarChart3, label: "Taqqoslash", id: "compare" },
  { icon: Map, label: "Xarita", id: "map" },
];

const bottomItems = [
  { icon: Bell, label: "Bildirishnomalar", id: "notifications" },
  { icon: Settings, label: "Sozlamalar", id: "settings" },
];

export default function Sidebar({ activePage, onNavigate, unreadCount }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col h-screen border-r"
      style={{
        background: "rgba(10, 15, 30, 0.95)",
        borderColor: "rgba(255,152,0,0.12)",
        backdropFilter: "blur(20px)",
        flexShrink: 0,
        overflow: "hidden",
      }}
    >
      {/* Collapse Button */}
      <motion.button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 z-10 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #ff9800, #fbbf24)",
          border: "none",
          boxShadow: "0 2px 12px rgba(255,152,0,0.4)",
        }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
      >
        {collapsed ? (
          <ChevronRight size={12} color="#0a0f1e" />
        ) : (
          <ChevronLeft size={12} color="#0a0f1e" />
        )}
      </motion.button>

      {/* Logo */}
      <div className="flex items-center gap-3 p-5 mb-2">
        <motion.div
          className="flex items-center justify-center w-9 h-9 rounded-xl flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #ff9800, #fbbf24)" }}
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Leaf size={18} color="#0a0f1e" />
        </motion.div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <p
                className="font-bold text-base leading-tight"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  background: "linear-gradient(135deg, #ff9800, #fbbf24)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Fructis
              </p>
              <p className="text-xs" style={{ color: "#475569" }}>
                Narx kuzatuvi
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Divider */}
      <div className="divider-apricot mx-4" />

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto overflow-x-hidden">
        <AnimatePresence>
          {!collapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-semibold uppercase tracking-widest px-3 mb-3"
              style={{ color: "#334155", letterSpacing: "0.1em" }}
            >
              Asosiy
            </motion.p>
          )}
        </AnimatePresence>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <motion.div
              key={item.id}
              className={`sidebar-item ${isActive ? "active" : ""}`}
              onClick={() => onNavigate(item.id)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              title={collapsed ? item.label : ""}
            >
              <Icon
                size={18}
                style={{
                  color: isActive ? "#ff9800" : "#64748b",
                  flexShrink: 0,
                }}
              />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    style={{ whiteSpace: "nowrap" }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "#ff9800" }}
                />
              )}
            </motion.div>
          );
        })}
      </nav>

      {/* Bottom Items */}
      <div className="px-3 pb-5 space-y-1">
        <div className="divider-apricot" />
        {bottomItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <motion.div
              key={item.id}
              className={`sidebar-item ${isActive ? "active" : ""}`}
              onClick={() => onNavigate(item.id)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              title={collapsed ? item.label : ""}
              style={{ position: "relative" }}
            >
              <div style={{ position: "relative", flexShrink: 0 }}>
                <Icon
                  size={18}
                  style={{ color: isActive ? "#ff9800" : "#64748b" }}
                />
                {item.id === "notifications" && unreadCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background: "#ef4444",
                      color: "#fff",
                      fontSize: "9px",
                    }}
                  >
                    {unreadCount}
                  </span>
                )}
              </div>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    style={{ whiteSpace: "nowrap" }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}

        {/* User Avatar */}
        <div className="divider-apricot" />
        <div className="flex items-center gap-3 px-3 py-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
            style={{ background: "linear-gradient(135deg,#ff9800,#fbbf24)", color: "#0a0f1e" }}
          >
            F
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
              >
                <p className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>
                  Fermer
                </p>
                <p className="text-xs" style={{ color: "#475569" }}>
                  Pro foydalanuvchi
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}
