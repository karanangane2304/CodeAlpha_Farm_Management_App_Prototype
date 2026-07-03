import { motion } from "motion/react";
import { TrendingUp, TrendingDown, Clock } from "lucide-react";
import { Card } from "./ui/card";
import { useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function MarketPrices() {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const { t } = useLanguage();

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const prices = [
    {
      crop: t("marketPrices.crops.tomato"),
      price: 2850,
      unit: t("marketPrices.quintal"),
      change: 12.5,
      trend: "up",
      volume: `450 ${t("marketPrices.tons")}`,
    },
    {
      crop: t("marketPrices.crops.onion"),
      price: 1200,
      unit: t("marketPrices.quintal"),
      change: -8.3,
      trend: "down",
      volume: `780 ${t("marketPrices.tons")}`,
    },
    {
      crop: t("marketPrices.crops.potato"),
      price: 1650,
      unit: t("marketPrices.quintal"),
      change: 5.2,
      trend: "up",
      volume: `620 ${t("marketPrices.tons")}`,
    },
    {
      crop: t("marketPrices.crops.wheat"),
      price: 2100,
      unit: t("marketPrices.quintal"),
      change: 3.1,
      trend: "up",
      volume: `1200 ${t("marketPrices.tons")}`,
    },
    {
      crop: t("marketPrices.crops.rice"),
      price: 3200,
      unit: t("marketPrices.quintal"),
      change: -2.4,
      trend: "down",
      volume: `890 ${t("marketPrices.tons")}`,
    },
    {
      crop: t("marketPrices.crops.cotton"),
      price: 5800,
      unit: t("marketPrices.quintal"),
      change: 15.7,
      trend: "up",
      volume: `340 ${t("marketPrices.tons")}`,
    },
    {
      crop: t("marketPrices.crops.soybean"),
      price: 4200,
      unit: t("marketPrices.quintal"),
      change: -5.8,
      trend: "down",
      volume: `560 ${t("marketPrices.tons")}`,
    },
    {
      crop: t("marketPrices.crops.sugarcane"),
      price: 320,
      unit: t("marketPrices.quintal"),
      change: 2.1,
      trend: "up",
      volume: `2100 ${t("marketPrices.tons")}`,
    },
  ];

  return (
    <div className="p-6 space-y-6 relative">
      <div className="absolute top-6 right-6 z-10">
        <LanguageSwitcher />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>{t("marketPrices.title")}</h1>
        <div className="flex items-center gap-2 mt-2">
          <Clock className="w-4 h-4 text-gray-500" />
          <motion.p
            key={lastUpdated.toISOString()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-gray-600"
          >
            {t("marketPrices.lastUpdated")}: {lastUpdated.toLocaleTimeString()}
          </motion.p>
        </div>
      </motion.div>

      {/* Price Ticker Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg overflow-hidden"
      >
        <div className="relative h-16 flex items-center">
          <motion.div
            animate={{ x: [0, -2000] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
            className="flex items-center gap-8 px-4 whitespace-nowrap"
          >
            {[...prices, ...prices].map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-white">
                <span className="font-semibold">{item.crop}</span>
                <span className="text-green-100">₹{item.price}</span>
                {item.trend === "up" ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span
                  className={
                    item.trend === "up" ? "text-green-200" : "text-red-200"
                  }
                >
                  {item.change > 0 ? "+" : ""}
                  {item.change}%
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Price Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {prices.map((item, index) => (
          <motion.div
            key={item.crop}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-lg">{item.crop}</h3>
                  <p className="text-sm text-gray-500">{item.volume} traded</p>
                </div>
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    delay: index * 0.2,
                  }}
                  className={`p-2 rounded-full ${
                    item.trend === "up" ? "bg-green-100" : "bg-red-100"
                  }`}
                >
                  {item.trend === "up" ? (
                    <TrendingUp
                      className={`w-5 h-5 ${
                        item.trend === "up" ? "text-green-600" : "text-red-600"
                      }`}
                    />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  )}
                </motion.div>
              </div>

              <div className="mt-4">
                <div className="flex items-baseline gap-2">
                  <motion.span
                    key={item.price}
                    initial={{ scale: 1.2, color: "#16a34a" }}
                    animate={{ scale: 1, color: "#000000" }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold"
                  >
                    ₹{item.price}
                  </motion.span>
                  <span className="text-gray-500">/{item.unit}</span>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  className="flex items-center gap-2 mt-3"
                >
                  <span
                    className={`text-sm font-semibold ${
                      item.trend === "up" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {item.change > 0 ? "+" : ""}
                    {item.change}%
                  </span>
                  <span className="text-xs text-gray-500">from yesterday</span>
                </motion.div>
              </div>

              {/* Progress Bar showing change */}
              <div className="mt-4 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${Math.min(Math.abs(item.change) * 5, 100)}%`,
                  }}
                  transition={{ delay: 0.6 + index * 0.05, duration: 0.8 }}
                  className={`h-full ${
                    item.trend === "up" ? "bg-green-500" : "bg-red-500"
                  }`}
                />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Market Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card className="p-6 bg-gradient-to-r from-blue-50 to-green-50">
          <h2 className="mb-4">Market Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600">Top Gainer</p>
              <p className="text-lg font-semibold text-green-600 mt-1">Cotton +15.7%</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Top Loser</p>
              <p className="text-lg font-semibold text-red-600 mt-1">Onion -8.3%</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Volume</p>
              <p className="text-lg font-semibold mt-1">7,940 tons</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Market Status</p>
              <motion.p
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-lg font-semibold text-green-600 mt-1"
              >
                • LIVE
              </motion.p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}