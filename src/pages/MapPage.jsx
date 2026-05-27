import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Store, Users, ShoppingBag, TrendingUp, ChevronRight, X } from "lucide-react";
import { formatPrice } from "../data/mockData";

const regions = [
  { id: "tashkent", name: "Toshkent", markets: 142, avgPrice: 16200, volume: "2.4t", coords: { x: 78, y: 35 } },
  { id: "samarkand", name: "Samarqand", markets: 98, avgPrice: 15800, volume: "3.1t", coords: { x: 45, y: 65 } },
  { id: "fergana", name: "Farg'ona", markets: 67, avgPrice: 17100, volume: "1.8t", coords: { x: 92, y: 52 } },
  { id: "namangan", name: "Namangan", markets: 54, avgPrice: 16800, volume: "1.2t", coords: { x: 88, y: 38 } },
  { id: "andijan", name: "Andijon", markets: 81, avgPrice: 16950, volume: "2.0t", coords: { x: 96, y: 45 } },
  { id: "bukhara", name: "Buxoro", markets: 45, avgPrice: 15600, volume: "0.9t", coords: { x: 32, y: 58 } },
];

export default function MapPage({ data }) {
  const { markets } = data;
  const [selectedRegion, setSelectedRegion] = useState(null);

  return (
    <div className="p-6 h-full flex flex-col gap-6" style={{ position: "relative", zIndex: 1 }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-1">
          <MapPin size={18} style={{ color: "#ff9800" }} />
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#475569" }}>
            Interaktiv Monitoring
          </span>
        </div>
        <h1
          className="text-2xl font-bold mb-1"
          style={{
            fontFamily: "'Outfit',sans-serif",
            background: "linear-gradient(135deg, #ff9800, #fbbf24)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          O'zbekiston Bozorlar Xaritasi
        </h1>
        <p className="text-sm" style={{ color: "#475569" }}>Viloyatlar bo'yicha narxlar va bozorlar hajmi</p>
      </motion.div>

      <div className="flex-1 grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Map Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="xl:col-span-2 glass p-8 relative flex items-center justify-center overflow-hidden min-h-[400px]"
        >
          {/* SVG Map of Uzbekistan Mockup */}
          <svg viewBox="0 0 800 500" className="w-full h-full max-h-[600px] opacity-80">
            {/* Simple Uzbekistan Path Mockup */}
            <motion.path
              d="M150,100 L300,50 L500,80 L700,50 L750,150 L650,250 L780,350 L700,450 L400,480 L100,400 L50,250 Z"
              fill="rgba(255,152,0,0.03)"
              stroke="rgba(255,152,0,0.2)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2 }}
            />
            
            {/* Grid for reference */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,152,0,0.05)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Region Pins */}
            {regions.map((reg) => (
              <motion.g 
                key={reg.id}
                onClick={() => setSelectedRegion(reg)}
                className="cursor-pointer"
                whileHover={{ scale: 1.1 }}
              >
                {/* Glow ring */}
                <motion.circle 
                  cx={`${reg.coords.x}%`} cy={`${reg.coords.y}%`} r="12" 
                  fill="rgba(255,152,0,0.15)"
                  animate={{ r: [12, 18, 12], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <circle cx={`${reg.coords.x}%`} cy={`${reg.coords.y}%`} r="5" fill="#ff9800" />
                
                {/* Label */}
                <text 
                  x={`${reg.coords.x}%`} y={`${reg.coords.y - 3}%`}
                  textAnchor="middle"
                  fill="#f1f5f9"
                  style={{ fontSize: "12px", fontWeight: "bold", fontFamily: "'Outfit',sans-serif", pointerEvents: "none" }}
                >
                  {reg.name}
                </text>
              </motion.g>
            ))}
          </svg>

          {/* Ambient Map Decoration */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[10px] font-bold text-[#475569] uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Tizim Onlayn
            </div>
            <div className="text-[10px] text-[#334155]">Koordinatalar: 41.3775° N, 64.5853° E</div>
          </div>
        </motion.div>

        {/* Info Panel */}
        <div className="flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {selectedRegion ? (
              <motion.div 
                key={selectedRegion.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-6 flex flex-col gap-5 h-full relative"
              >
                <button 
                  onClick={() => setSelectedRegion(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <X size={16} className="text-[#475569]" />
                </button>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center">
                    <MapPin size={24} className="text-[#ff9800]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#f1f5f9] font-outfit">{selectedRegion.name} viloyati</h2>
                    <p className="text-xs text-[#475569]">Mintaqaviy bozor tahlili</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-white/3 border border-white/5">
                    <div className="text-[10px] uppercase text-[#475569] mb-1 font-bold tracking-wider">O'rtacha Narx</div>
                    <div className="text-lg font-bold text-[#ff9800]">{selectedRegion.avgPrice.toLocaleString()} <span className="text-xs font-normal text-[#64748b]">sm</span></div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/3 border border-white/5">
                    <div className="text-[10px] uppercase text-[#475569] mb-1 font-bold tracking-wider">Kunlik Hajm</div>
                    <div className="text-lg font-bold text-green-500">{selectedRegion.volume}</div>
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  <h3 className="text-xs font-bold text-[#475569] uppercase tracking-widest mb-2">Asosiy Bozorlar</h3>
                  {markets.filter(m => m.region.includes(selectedRegion.name)).map(m => (
                    <div key={m.id} className="p-3 rounded-xl bg-white/2 border border-white/3 flex items-center justify-between group hover:bg-white/5 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Store size={14} className="text-[#64748b]" />
                        <div>
                          <p className="text-sm font-bold text-[#e2e8f0]">{m.name}</p>
                          <p className="text-[10px] text-[#475569]">{m.sellers} sotuvchi</p>
                        </div>
                      </div>
                      <ChevronRight size={14} className="text-[#334155] group-hover:text-[#ff9800] transition-colors" />
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/10">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp size={14} className="text-[#ff9800]" />
                    <span className="text-xs font-bold text-[#ff9800] uppercase">Mavsumiy Bashorat</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#64748b]">
                    Ushbu mintaqada kelgusi 2 hafta ichida narxlar 5-8% gacha pasayishi kutilmoqda.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass p-8 flex flex-col items-center justify-center text-center gap-4 h-full border-dashed"
              >
                <div className="w-16 h-16 rounded-full bg-white/3 flex items-center justify-center mb-2">
                  <MapPin size={32} className="text-[#334155]" />
                </div>
                <h2 className="text-lg font-bold text-[#f1f5f9] font-outfit">Hududni tanlang</h2>
                <p className="text-sm text-[#475569] max-w-[200px]">
                  Viloyatlar bo'yicha batafsil ma'lumot olish uchun xaritadagi nuqtalarni tanlang.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
