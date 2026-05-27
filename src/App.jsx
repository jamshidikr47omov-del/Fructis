import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import NotificationPanel from "./components/NotificationPanel";
import FloatingParticles from "./components/FloatingParticles";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Markets from "./pages/Markets";
import LoginPage from "./pages/LoginPage";
import MapPage from "./pages/MapPage"; // We will create this next
import { usePriceData } from "./hooks/usePriceData";

function ComingSoon({ title, emoji }) {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-96 text-center p-6"
      style={{ position: "relative", zIndex: 1 }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <span className="text-7xl mb-6 block animate-float">{emoji}</span>
        <h2
          className="text-2xl font-bold mb-3"
          style={{
            fontFamily: "'Outfit',sans-serif",
            background: "linear-gradient(135deg, #ff9800, #fbbf24)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {title}
        </h2>
        <p className="text-sm" style={{ color: "#475569" }}>
          Bu sahifa tez kunda ishga tushadi 🚀
        </p>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const priceData = usePriceData();

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("fructis_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("fructis_user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("fructis_user");
  };

  if (!user) {
    return (
      <>
        <FloatingParticles />
        <LoginPage onLogin={handleLogin} />
      </>
    );
  }

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard data={priceData} />;
      case "analytics":
        return <Analytics data={priceData} />;
      case "markets":
        return <Markets data={priceData} />;
      case "compare":
        return <ComingSoon title="Taqqoslash Rejimi" emoji="⚖️" />;
      case "map":
        return <MapPage data={priceData} />;
      case "notifications":
        return <ComingSoon title="Bildirishnomalar" emoji="🔔" />;
      case "settings":
        return <ComingSoon title="Sozlamalar" emoji="⚙️" />;
      default:
        return <Dashboard data={priceData} />;
    }
  };

  return (
    <div
      className="grid-bg"
      style={{
        display: "flex",
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0a0f1e 0%, #0d1526 50%, #0a0f1e 100%)",
        position: "relative",
      }}
    >
      {/* Floating Particle Background */}
      <FloatingParticles />

      {/* Background Orbs */}
      <div
        className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,152,0,0.04), transparent)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="fixed bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(139,92,246,0.04), transparent)",
          filter: "blur(60px)",
        }}
      />

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={(page) => {
          setActivePage(page);
          setShowNotifications(false);
        }}
        unreadCount={priceData.unreadCount}
      />

      {/* Main Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Header */}
        <div style={{ position: "relative" }}>
          <Header
            lastUpdated={priceData.lastUpdated}
            onRefresh={priceData.refresh}
            isLoading={priceData.isLoading}
            unreadCount={priceData.unreadCount}
            onBellClick={() => setShowNotifications((v) => !v)}
            onLogout={handleLogout}
            user={user}
          />

          {/* Notification Panel */}
          <AnimatePresence>
            {showNotifications && (
              <NotificationPanel
                notifications={priceData.notifications}
                onClose={() => setShowNotifications(false)}
                onMarkAllRead={() => {
                  priceData.markAllRead();
                  setShowNotifications(false);
                }}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Page Content */}
        <main
          style={{
            flex: 1,
            overflowY: "auto",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Overlay for notifications */}
      <AnimatePresence>
        {showNotifications && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowNotifications(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 40,
              background: "rgba(0,0,0,0.3)",
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

