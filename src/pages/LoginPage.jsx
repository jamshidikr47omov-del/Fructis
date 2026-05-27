import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Eye, EyeOff, User, Lock, Shield, Sprout, ShoppingBag } from "lucide-react";

const DEMO_USERS = [
  {
    id: 1,
    name: "Akbar Razzaqov",
    email: "fermer@fructis.uz",
    password: "fermer123",
    role: "farmer",
    roleLabel: "Fermer",
    icon: Sprout,
    color: "#10b981",
    description: "Narxlarni qo'shish va boshqarish",
  },
  {
    id: 2,
    name: "Malika Yusupova",
    email: "xaridor@fructis.uz",
    password: "xaridor123",
    role: "consumer",
    roleLabel: "Xaridor",
    icon: ShoppingBag,
    color: "#3b82f6",
    description: "Narxlarni kuzatish va tahlil qilish",
  },
  {
    id: 3,
    name: "Admin",
    email: "admin@fructis.uz",
    password: "admin123",
    role: "admin",
    roleLabel: "Administrator",
    icon: Shield,
    color: "#8b5cf6",
    description: "To'liq tizimni boshqarish",
  },
];

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState("login"); // login | selectRole

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const user = DEMO_USERS.find(
        (u) => u.email === email && u.password === password
      );
      if (user) {
        onLogin(user);
      } else {
        setError("Email yoki parol noto'g'ri!");
        setLoading(false);
      }
    }, 900);
  };

  const handleDemoLogin = (user) => {
    setLoading(true);
    setTimeout(() => onLogin(user), 700);
  };

  return (
    <div
      className="min-h-screen grid-bg flex items-center justify-center p-4"
      style={{
        background: "linear-gradient(135deg, #0a0f1e 0%, #0d1526 60%, #0a0f1e 100%)",
      }}
    >
      {/* Ambient orbs */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,152,0,0.06), transparent)", filter: "blur(80px)" }} />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.06), transparent)", filter: "blur(80px)" }} />

      <div className="w-full max-w-4xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left — Branding */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block"
        >
          <div className="flex items-center gap-3 mb-8">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #ff9800, #fbbf24)" }}
            >
              <Leaf size={22} color="#0a0f1e" />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{
                fontFamily: "'Outfit',sans-serif",
                background: "linear-gradient(135deg, #ff9800, #fbbf24)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>Fructis</h1>
              <p className="text-xs" style={{ color: "#475569" }}>O'rik Narx Kuzatuvi</p>
            </div>
          </div>

          <h2 className="text-4xl font-bold mb-4 leading-tight" style={{ fontFamily: "'Outfit',sans-serif", color: "#f1f5f9" }}>
            O'rik bozorini{" "}
            <span style={{
              background: "linear-gradient(135deg, #ff9800, #fbbf24)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>real vaqtda</span>{" "}
            kuzating
          </h2>
          <p className="mb-8 text-base leading-relaxed" style={{ color: "#475569" }}>
            Fermerlar va xaridorlar uchun eng qulay narx kuzatuv platformasi. Barcha bozorlar, barcha navlar — bir joyda.
          </p>

          {/* Features */}
          {[
            { emoji: "📊", text: "Interaktiv narx grafiklar" },
            { emoji: "🔔", text: "Narx o'zgarishi bildirishnomalari" },
            { emoji: "🏪", text: "6 ta viloyat bozori monitoring" },
            { emoji: "🗺️", text: "O'zbekiston xaritasida bozorlar" },
          ].map((f) => (
            <div key={f.text} className="flex items-center gap-3 mb-3">
              <span className="text-xl">{f.emoji}</span>
              <span className="text-sm" style={{ color: "#64748b" }}>{f.text}</span>
            </div>
          ))}

          {/* Floating apricots */}
          <div className="relative h-16 mt-8">
            {["🍑", "🍊", "🤍", "⭐"].map((e, i) => (
              <motion.span
                key={i}
                className="absolute text-3xl"
                style={{ left: `${i * 25}%` }}
                animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.6 }}
              >
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Right — Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="glass p-8 rounded-2xl"
        >
          {/* Logo (mobile) */}
          <div className="flex items-center gap-2 mb-6 lg:hidden">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #ff9800, #fbbf24)" }}>
              <Leaf size={16} color="#0a0f1e" />
            </div>
            <span className="font-bold text-lg" style={{
              fontFamily: "'Outfit',sans-serif",
              background: "linear-gradient(135deg, #ff9800, #fbbf24)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>Fructis</span>
          </div>

          <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: "'Outfit',sans-serif", color: "#f1f5f9" }}>
            Xush kelibsiz! 👋
          </h2>
          <p className="text-sm mb-6" style={{ color: "#475569" }}>
            Hisobingizga kiring
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-xs font-medium mb-1.5 block" style={{ color: "#64748b" }}>
                Email manzil
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#475569" }} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@fructis.uz"
                  required
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#e2e8f0",
                    fontFamily: "'Inter',sans-serif",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(255,152,0,0.4)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-medium mb-1.5 block" style={{ color: "#64748b" }}>
                Parol
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#475569" }} />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#e2e8f0",
                    fontFamily: "'Inter',sans-serif",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(255,152,0,0.4)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ background: "none", border: "none", color: "#475569" }}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs py-2 px-3 rounded-lg"
                  style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.2)" }}
                >
                  ⚠️ {error}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl font-bold text-sm transition-all"
              style={{
                background: loading ? "rgba(255,152,0,0.4)" : "linear-gradient(135deg, #ff9800, #fbbf24)",
                color: "#0a0f1e",
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "'Inter',sans-serif",
              }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                    style={{ display: "inline-block" }}
                  >⟳</motion.span>
                  Kirish...
                </span>
              ) : "Kirish →"}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
            <span className="text-xs" style={{ color: "#334155" }}>yoki demo bilan kiring</span>
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          {/* Demo Roles */}
          <div className="space-y-2">
            {DEMO_USERS.map((user) => {
              const Icon = user.icon;
              return (
                <motion.button
                  key={user.id}
                  onClick={() => handleDemoLogin(user)}
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all cursor-pointer"
                  style={{
                    background: `${user.color}08`,
                    border: `1px solid ${user.color}20`,
                    fontFamily: "'Inter',sans-serif",
                  }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${user.color}15` }}>
                    <Icon size={16} style={{ color: user.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>{user.roleLabel}</p>
                    <p className="text-xs truncate" style={{ color: "#475569" }}>{user.description}</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md" style={{
                    background: `${user.color}15`, color: user.color,
                  }}>Demo</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
