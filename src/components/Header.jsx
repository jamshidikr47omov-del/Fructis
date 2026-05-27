import { motion } from "framer-motion";
import { Bell, RefreshCw, Search, Sun, Zap, LogOut, User as UserIcon } from "lucide-react";

export default function Header({ 
  lastUpdated, 
  onRefresh, 
  isLoading, 
  unreadCount, 
  onBellClick, 
  onLogout, 
  user 
}) {
  const timeStr = lastUpdated
    ? lastUpdated.toLocaleTimeString("uz-UZ", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "--:--:--";

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between px-6 py-4 border-b"
      style={{
        background: "rgba(10, 15, 30, 0.8)",
        borderColor: "rgba(255,152,0,0.1)",
        backdropFilter: "blur(20px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Left — Title & Live badge */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:block">
          <h1
            className="text-lg font-bold"
            style={{
              fontFamily: "'Outfit', sans-serif",
              background: "linear-gradient(135deg, #ff9800, #fbbf24)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            O'rik Narx Paneli
          </h1>
          <p className="text-xs" style={{ color: "#475569" }}>
            Apricot Price Dashboard
          </p>
        </div>

        {/* Live Indicator */}
        <motion.div
          className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold"
          style={{
            background: "rgba(16,185,129,0.1)",
            border: "1px solid rgba(16,185,129,0.25)",
            color: "#10b981",
          }}
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "#10b981", boxShadow: "0 0 6px #10b981" }}
          />
          JONLI
        </motion.div>
      </div>

      {/* Center — Search */}
      <div
        className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          minWidth: 200,
        }}
      >
        <Search size={14} style={{ color: "#475569" }} />
        <input
          type="text"
          placeholder="Bozor yoki nav..."
          className="bg-transparent outline-none text-sm flex-1"
          style={{ color: "#94a3b8", fontFamily: "'Inter', sans-serif" }}
        />
      </div>

      {/* Right — User, Clock, Refresh, Bell */}
      <div className="flex items-center gap-3">
        {/* User Profile */}
        <div className="flex items-center gap-2 mr-2 px-2 py-1 rounded-xl glass-light border border-white/5">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: user?.color || "#ff9800", color: "#0a0f1e" }}
          >
            {user?.icon ? <user.icon size={16} /> : <UserIcon size={16} />}
          </div>
          <div className="hidden md:block">
            <p className="text-xs font-bold leading-none" style={{ color: "#f1f5f9" }}>{user?.name || "Mehmon"}</p>
            <p className="text-[10px] uppercase font-bold tracking-tighter" style={{ color: user?.color || "#ff9800" }}>{user?.roleLabel || "Xaridor"}</p>
          </div>
        </div>

        {/* Clock */}
        <div
          className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs"
          style={{
            background: "rgba(255,152,0,0.06)",
            border: "1px solid rgba(255,152,0,0.12)",
            color: "#94a3b8",
            fontFamily: "monospace",
          }}
        >
          <Zap size={12} style={{ color: "#ff9800" }} />
          {timeStr}
        </div>

        {/* Refresh */}
        <motion.button
          onClick={onRefresh}
          className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
          style={{
            background: "rgba(255,152,0,0.08)",
            border: "1px solid rgba(255,152,0,0.18)",
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div animate={{ rotate: isLoading ? 360 : 0 }} transition={{ duration: 0.8 }}>
            <RefreshCw size={15} style={{ color: "#ff9800" }} />
          </motion.div>
        </motion.button>

        {/* Bell */}
        <motion.button
          onClick={onBellClick}
          className="relative w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.18)",
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell size={15} style={{ color: "#ef4444" }} />
          {unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center"
              style={{ background: "#ef4444", color: "#fff", fontSize: "9px" }}
            >
              {unreadCount}
            </motion.span>
          )}
        </motion.button>

        {/* Logout */}
        <motion.button
          onClick={onLogout}
          className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          whileHover={{ scale: 1.05, background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.2)" }}
          whileTap={{ scale: 0.95 }}
          title="Chiqish"
        >
          <LogOut size={15} style={{ color: "#64748b" }} />
        </motion.button>
      </div>
    </motion.header>
  );
}

