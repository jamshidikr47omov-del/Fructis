import { useState, useEffect, useCallback } from "react";
import {
  priceHistory,
  currentPrices,
  markets,
  notifications,
  dashboardStats,
} from "../data/mockData";

export function usePriceData(selectedVariety = "alocha") {
  const [prices, setPrices] = useState(currentPrices);
  const [history, setHistory] = useState(priceHistory[selectedVariety]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [unreadCount, setUnreadCount] = useState(
    notifications.filter((n) => !n.read).length
  );

  // Simulate live price updates every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPrices((prev) => {
        const updated = { ...prev };
        Object.keys(updated).forEach((key) => {
          const randomChange = (Math.random() - 0.48) * 0.02 * updated[key].price;
          const newPrice = Math.round(updated[key].price + randomChange);
          const changeFromOriginal = newPrice - currentPrices[key].price;
          updated[key] = {
            ...updated[key],
            price: newPrice,
            change: Math.round(changeFromOriginal),
            changePercent: parseFloat(
              ((changeFromOriginal / currentPrices[key].price) * 100).toFixed(2)
            ),
          };
        });
        return updated;
      });
      setLastUpdated(new Date());
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  // Update history when variety changes
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setHistory(priceHistory[selectedVariety]);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [selectedVariety]);

  const refresh = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 800);
  }, []);

  const markAllRead = useCallback(() => {
    setUnreadCount(0);
  }, []);

  return {
    prices,
    history,
    markets,
    notifications,
    stats: dashboardStats,
    isLoading,
    lastUpdated,
    unreadCount,
    refresh,
    markAllRead,
    currentPrice: prices[selectedVariety],
  };
}
