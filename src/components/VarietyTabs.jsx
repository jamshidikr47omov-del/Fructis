import { motion } from "framer-motion";
import { varieties } from "../data/mockData";

export default function VarietyTabs({ selected, onSelect, prices }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {varieties.map((variety, i) => {
        const isSelected = selected === variety.id;
        const price = prices?.[variety.id];
        const isUp = price?.changePercent > 0;

        return (
          <motion.button
            key={variety.id}
            onClick={() => onSelect(variety.id)}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className={`variety-tab ${
              isSelected
                ? variety.id === "oqpar"
                  ? "active-white"
                  : "active-orange"
                : "inactive"
            }`}
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            <span className="mr-1.5">{variety.emoji}</span>
            {variety.name}
            {price && isSelected && (
              <span
                className="ml-2 text-xs font-bold opacity-75"
                style={{ color: isUp ? "#10b981" : "#ef4444" }}
              >
                {isUp ? "▲" : "▼"} {Math.abs(price.changePercent)}%
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
