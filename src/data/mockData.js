// ===== APRICOT VARIETIES =====
export const varieties = [
  {
    id: "alocha",
    name: "Alocha",
    nameUz: "Alocha o'rik",
    color: "#ff9800",
    secondaryColor: "#fbbf24",
    emoji: "🍑",
    description: "Eng keng tarqalgan mahalliy nav",
    season: "Iyun - Iyul",
  },
  {
    id: "oqpar",
    name: "Oq Par",
    nameUz: "Oq Par o'rik",
    color: "#fef9c3",
    secondaryColor: "#fde68a",
    emoji: "🤍",
    description: "Noyob oq rangli premium nav",
    season: "Iyul - Avgust",
  },
  {
    id: "subhoni",
    name: "Subhoni",
    nameUz: "Subhoni o'rik",
    color: "#fb923c",
    secondaryColor: "#f97316",
    emoji: "🍊",
    description: "Shirin va xushbo'y Samarqand navi",
    season: "Iyun - Iyul",
  },
  {
    id: "skoro",
    name: "Erta Pishgan",
    nameUz: "Erta pishgan",
    color: "#facc15",
    secondaryColor: "#eab308",
    emoji: "⭐",
    description: "Birinchi pishib yetishadigan nav",
    season: "May - Iyun",
  },
];

// ===== GENERATE PRICE HISTORY =====
function generatePriceData(basePrice, days = 30, volatility = 0.08) {
  const data = [];
  let price = basePrice;
  const today = new Date();
  for (let i = days; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const change = (Math.random() - 0.48) * volatility * price;
    price = Math.max(basePrice * 0.6, Math.min(basePrice * 1.5, price + change));
    data.push({
      date: date.toLocaleDateString("uz-UZ", { day: "2-digit", month: "short" }),
      fullDate: date.toISOString().split("T")[0],
      price: Math.round(price),
      volume: Math.floor(Math.random() * 500 + 100),
    });
  }
  return data;
}

export const priceHistory = {
  alocha: generatePriceData(8500, 30, 0.07),
  oqpar: generatePriceData(22000, 30, 0.06),
  subhoni: generatePriceData(11000, 30, 0.08),
  skoro: generatePriceData(14000, 30, 0.09),
};

// ===== CURRENT PRICES =====
export const currentPrices = {
  alocha: {
    price: 8750,
    change: +250,
    changePercent: +2.94,
    min: 7200,
    max: 10500,
    avg: 8600,
    unit: "kg",
    currency: "UZS",
  },
  oqpar: {
    price: 22500,
    change: -800,
    changePercent: -3.43,
    min: 18000,
    max: 28000,
    avg: 21500,
    unit: "kg",
    currency: "UZS",
  },
  subhoni: {
    price: 11200,
    change: +450,
    changePercent: +4.18,
    min: 9500,
    max: 13000,
    avg: 10800,
    unit: "kg",
    currency: "UZS",
  },
  skoro: {
    price: 14300,
    change: -200,
    changePercent: -1.38,
    min: 12000,
    max: 17000,
    avg: 14000,
    unit: "kg",
    currency: "UZS",
  },
};

// ===== MARKETS =====
export const markets = [
  {
    id: 1,
    name: "Chorsu Bozori",
    city: "Toshkent",
    region: "Toshkent shahri",
    isOpen: true,
    type: "Ulgurji",
    rating: 4.8,
    sellers: 142,
    coordinates: { lat: 41.327, lng: 69.234 },
    prices: { alocha: 8200, oqpar: 22000, subhoni: 10800, skoro: 13500 },
    trend: "up",
    volume: "2.4 tonna",
  },
  {
    id: 2,
    name: "Samarqand Bozori",
    city: "Samarqand",
    region: "Samarqand viloyati",
    isOpen: true,
    type: "Ulgurji",
    rating: 4.9,
    sellers: 98,
    coordinates: { lat: 39.654, lng: 66.975 },
    prices: { alocha: 7800, oqpar: 21000, subhoni: 10200, skoro: 13000 },
    trend: "up",
    volume: "3.1 tonna",
  },
  {
    id: 3,
    name: "Farg'ona Bozori",
    city: "Farg'ona",
    region: "Farg'ona viloyati",
    isOpen: true,
    type: "Chakana",
    rating: 4.6,
    sellers: 67,
    coordinates: { lat: 40.384, lng: 71.787 },
    prices: { alocha: 9000, oqpar: 23500, subhoni: 11500, skoro: 14800 },
    trend: "stable",
    volume: "1.8 tonna",
  },
  {
    id: 4,
    name: "Namangan Bozori",
    city: "Namangan",
    region: "Namangan viloyati",
    isOpen: false,
    type: "Ulgurji",
    rating: 4.5,
    sellers: 54,
    coordinates: { lat: 41.004, lng: 71.672 },
    prices: { alocha: 8800, oqpar: 22800, subhoni: 11000, skoro: 14200 },
    trend: "down",
    volume: "1.2 tonna",
  },
  {
    id: 5,
    name: "Andijon Bozori",
    city: "Andijon",
    region: "Andijon viloyati",
    isOpen: true,
    type: "Chakana",
    rating: 4.7,
    sellers: 81,
    coordinates: { lat: 40.783, lng: 72.344 },
    prices: { alocha: 8600, oqpar: 23000, subhoni: 11200, skoro: 14500 },
    trend: "up",
    volume: "2.0 tonna",
  },
  {
    id: 6,
    name: "Buxoro Bozori",
    city: "Buxoro",
    region: "Buxoro viloyati",
    isOpen: true,
    type: "Ulgurji",
    rating: 4.4,
    sellers: 45,
    coordinates: { lat: 39.768, lng: 64.422 },
    prices: { alocha: 8100, oqpar: 21500, subhoni: 10500, skoro: 13800 },
    trend: "stable",
    volume: "0.9 tonna",
  },
];

// ===== NOTIFICATIONS =====
export const notifications = [
  {
    id: 1,
    type: "price_drop",
    title: "Narx pasaydi!",
    message: "Oq Par navi Samarqand bozorida 8% ga tushdi",
    variety: "oqpar",
    time: "5 daqiqa oldin",
    read: false,
    change: -8,
  },
  {
    id: 2,
    type: "price_rise",
    title: "Narx ko'tarildi!",
    message: "Subhoni navi Farg'ona bozorida 12% ga oshdi",
    variety: "subhoni",
    time: "23 daqiqa oldin",
    read: false,
    change: +12,
  },
  {
    id: 3,
    type: "market_alert",
    title: "Bozor yopildi",
    message: "Namangan bozori bugun erta yopildi",
    variety: null,
    time: "1 soat oldin",
    read: true,
    change: null,
  },
  {
    id: 4,
    type: "price_drop",
    title: "Yaxshi imkoniyat!",
    message: "Alocha navi Chorsu bozorida haftalik minimumda",
    variety: "alocha",
    time: "2 soat oldin",
    read: true,
    change: -5,
  },
  {
    id: 5,
    type: "info",
    title: "Yangi ma'lumot",
    message: "Bu yil hosildorlik o'tgan yildan 15% yuqori",
    variety: null,
    time: "3 soat oldin",
    read: true,
    change: null,
  },
];

// ===== STATS =====
export const dashboardStats = {
  totalVolume: "12.4 tonna",
  totalVolumeChange: +8.5,
  avgMarketPrice: 16187,
  avgPriceChange: +2.1,
  activeMarkets: 5,
  totalMarkets: 6,
  activeSellers: 487,
  activeSellersChange: +12,
};

// ===== WEEKLY COMPARISON (all varieties) =====
export const weeklyComparison = [
  { day: "Du", alocha: 8100, oqpar: 21800, subhoni: 10600, skoro: 13900 },
  { day: "Se", alocha: 8300, oqpar: 22100, subhoni: 10900, skoro: 14100 },
  { day: "Ch", alocha: 8600, oqpar: 21500, subhoni: 11100, skoro: 14000 },
  { day: "Pa", alocha: 8450, oqpar: 22800, subhoni: 10800, skoro: 14600 },
  { day: "Ju", alocha: 8700, oqpar: 23200, subhoni: 11300, skoro: 14400 },
  { day: "Sh", alocha: 8900, oqpar: 22500, subhoni: 11500, skoro: 14900 },
  { day: "Ya", alocha: 8750, oqpar: 22500, subhoni: 11200, skoro: 14300 },
];

// ===== SEASONAL FORECAST =====
export const seasonalForecast = [
  { month: "May", alocha: 12000, oqpar: 30000, subhoni: 16000, skoro: 18000, label: "Erta" },
  { month: "Iyun", alocha: 9000, oqpar: 25000, subhoni: 12000, skoro: 14000, label: "Bosh" },
  { month: "Iyul", alocha: 7500, oqpar: 20000, subhoni: 10000, skoro: 11000, label: "Cho'qqi" },
  { month: "Avg", alocha: 9500, oqpar: 22000, subhoni: 12500, skoro: 12000, label: "Oxir" },
  { month: "Sep", alocha: 14000, oqpar: 32000, subhoni: 18000, skoro: 0, label: "Past" },
];

// ===== FORMAT HELPERS =====
export function formatPrice(price) {
  return price.toLocaleString("uz-UZ") + " so'm";
}

export function formatPriceShort(price) {
  if (price >= 1000) {
    return (price / 1000).toFixed(1) + "K";
  }
  return price.toString();
}
