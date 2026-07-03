import { motion } from "motion/react";
import {
  Lightbulb,
  Sun,
  CloudRain,
  Wind,
  Droplets,
  ThermometerSun,
  Calendar,
  TrendingUp,
  Leaf,
  Clock,
} from "lucide-react";
import { Card } from "./ui/card";
import { useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function DailyCropTips() {
  const [currentTip, setCurrentTip] = useState(0);
  const [currentDate, setCurrentDate] = useState(new Date());
  const { t } = useLanguage();

  const tips = [
    {
      title: t("dailyTips.tips.earlyMorningWatering.title"),
      description: t("dailyTips.tips.earlyMorningWatering.description"),
      category: t("dailyTips.categories.irrigation"),
      icon: Droplets,
      color: "blue",
    },
    {
      title: t("dailyTips.tips.monitorSoilMoisture.title"),
      description: t("dailyTips.tips.monitorSoilMoisture.description"),
      category: t("dailyTips.categories.soilCare"),
      icon: Leaf,
      color: "green",
    },
    {
      title: t("dailyTips.tips.pestInspection.title"),
      description: t("dailyTips.tips.pestInspection.description"),
      category: t("dailyTips.categories.pest"),
      icon: TrendingUp,
      color: "orange",
    },
    {
      title: t("dailyTips.tips.pruneForGrowth.title"),
      description: t("dailyTips.tips.pruneForGrowth.description"),
      category: t("dailyTips.categories.maintenance"),
      icon: Leaf,
      color: "green",
    },
    {
      title: t("dailyTips.tips.mulchingBenefits.title"),
      description: t("dailyTips.tips.mulchingBenefits.description"),
      category: t("dailyTips.categories.soilCare"),
      icon: Leaf,
      color: "green",
    },
  ];

  const weatherForecast = [
    {
      day: t("dailyTips.todayDate"),
      temp: 28,
      condition: t("dailyTips.weather.partlyCloudy"),
      icon: Sun,
      humidity: 65,
      wind: 12,
      advice: "Good day for general field work. Apply foliar spray in the evening.",
    },
    {
      day: "Tomorrow",
      temp: 26,
      condition: "Light Rain",
      icon: CloudRain,
      humidity: 80,
      wind: 18,
      advice: "Postpone irrigation. Good for transplanting seedlings.",
    },
    {
      day: "Day After",
      temp: 27,
      condition: "Sunny",
      icon: Sun,
      humidity: 60,
      wind: 10,
      advice: "Perfect for harvesting. Monitor for increased pest activity.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentTipData = tips[currentTip];
  const TipIcon = currentTipData.icon;

  const getColorClasses = (color: string) => {
    const colors: Record<string, any> = {
      blue: {
        bg: "bg-blue-50",
        border: "border-blue-200",
        icon: "bg-blue-100",
        text: "text-blue-600",
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-200",
        icon: "bg-green-100",
        text: "text-green-600",
      },
      orange: {
        bg: "bg-orange-50",
        border: "border-orange-200",
        icon: "bg-orange-100",
        text: "text-orange-600",
      },
    };
    return colors[color] || colors.green;
  };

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
        <div className="flex items-center justify-between">
          <div>
            <h1>{t("dailyTips.title")}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Calendar className="w-4 h-4 text-gray-500" />
              <p className="text-gray-600">
                {currentDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="bg-yellow-100 p-3 rounded-full"
          >
            <Lightbulb className="w-8 h-8 text-yellow-600" />
          </motion.div>
        </div>
      </motion.div>

      {/* Featured Daily Tip */}
      <motion.div
        key={currentTip}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.5 }}
      >
        <Card
          className={`p-6 border-2 ${
            getColorClasses(currentTipData.color).border
          } ${getColorClasses(currentTipData.color).bg}`}
        >
          <div className="flex items-start gap-4">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className={`p-4 rounded-full ${
                getColorClasses(currentTipData.color).icon
              }`}
            >
              <TipIcon
                className={`w-8 h-8 ${getColorClasses(currentTipData.color).text}`}
              />
            </motion.div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    getColorClasses(currentTipData.color).icon
                  } ${getColorClasses(currentTipData.color).text} font-semibold`}
                >
                  {currentTipData.category}
                </span>
                <span className="text-sm text-gray-500">{t("dailyTips.todayTip")}</span>
              </div>

              <h2 className="mb-3">{currentTipData.title}</h2>
              <p className="text-gray-700 leading-relaxed">
                {currentTipData.description}
              </p>
            </div>
          </div>

          {/* Tip Navigation Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {tips.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTip(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentTip
                    ? "bg-green-600 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Weather-Based Advice */}
      <div>
        <h2 className="mb-4">3-Day Weather Forecast & Advice</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {weatherForecast.map((forecast, index) => {
            const WeatherIcon = forecast.icon;

            return (
              <motion.div
                key={forecast.day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card className="p-5 hover:shadow-lg transition-shadow">
                  <div className="text-center mb-4">
                    <p className="text-sm text-gray-600 mb-2">{forecast.day}</p>
                    <motion.div
                      animate={{
                        y: forecast.icon === CloudRain ? [0, -5, 0] : [0, -3, 0],
                        rotate: forecast.icon === Sun ? [0, 360] : 0,
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: forecast.icon === CloudRain ? 1.5 : 4,
                        ease: "linear",
                      }}
                      className="flex justify-center mb-3"
                    >
                      <WeatherIcon
                        className={`w-12 h-12 ${
                          forecast.icon === Sun
                            ? "text-yellow-500"
                            : "text-blue-500"
                        }`}
                      />
                    </motion.div>
                    <p className="text-3xl font-bold mb-1">{forecast.temp}°C</p>
                    <p className="text-sm text-gray-600">{forecast.condition}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b">
                    <div className="flex items-center gap-2 text-sm">
                      <Droplets className="w-4 h-4 text-blue-600" />
                      <span className="text-gray-600">{forecast.humidity}%</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Wind className="w-4 h-4 text-gray-600" />
                      <span className="text-gray-600">{forecast.wind} km/h</span>
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="bg-green-50 p-3 rounded-lg border border-green-200"
                  >
                    <p className="text-sm text-green-800">
                      <strong>💡 Advice:</strong> {forecast.advice}
                    </p>
                  </motion.div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* All Tips List */}
      <div>
        <h2 className="mb-4">Today's Complete Guide</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {tips.map((tip, index) => {
            const Icon = tip.icon;
            const colors = getColorClasses(tip.color);

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="p-5 h-full hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`p-2 rounded-lg ${colors.icon}`}>
                      <Icon className={`w-5 h-5 ${colors.text}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{tip.title}</h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${colors.icon} ${colors.text}`}
                      >
                        {tip.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">{tip.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="p-6 bg-gradient-to-r from-green-600 to-green-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white mb-2">Want personalized tips?</h3>
              <p className="text-green-100">
                Get advice tailored to your crops and location
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
            >
              Customize Tips
            </motion.button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}