import { motion } from "motion/react";
import {
  CloudRain,
  Sun,
  Cloud,
  Wind,
  Droplets,
  ThermometerSun,
  AlertCircle,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { Card } from "./ui/card";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Dashboard() {
  const { t } = useLanguage();

  const weatherData = {
    current: {
      temp: 28,
      condition: t("dashboard.weather.partlyCloudy"),
      humidity: 65,
      wind: 12,
    },
    forecast: [
      { day: t("dashboard.days.mon"), icon: Sun, temp: 30, condition: t("dashboard.weather.sunny") },
      { day: t("dashboard.days.tue"), icon: CloudRain, temp: 26, condition: t("dashboard.weather.rainy") },
      { day: t("dashboard.days.wed"), icon: Cloud, temp: 27, condition: t("dashboard.weather.cloudy") },
      { day: t("dashboard.days.thu"), icon: Sun, temp: 29, condition: t("dashboard.weather.sunny") },
      { day: t("dashboard.days.fri"), icon: CloudRain, temp: 25, condition: t("dashboard.weather.rainy") },
    ],
  };

  const alerts = [
    {
      id: 1,
      type: "high",
      title: t("dashboard.alerts.rainfall"),
      message: t("dashboard.alerts.rainfallMsg"),
      time: "2 hours ago",
    },
    {
      id: 2,
      type: "medium",
      title: t("dashboard.alerts.pest"),
      message: t("dashboard.alerts.pestMsg"),
      time: "5 hours ago",
    },
    {
      id: 3,
      type: "low",
      title: t("dashboard.alerts.market"),
      message: t("dashboard.alerts.marketMsg"),
      time: "1 day ago",
    },
  ];

  const weeklyAdvisory = [
    { day: t("dashboard.days.monday"), task: t("dashboard.advisory.task1") },
    { day: t("dashboard.days.wednesday"), task: t("dashboard.advisory.task2") },
    { day: t("dashboard.days.friday"), task: t("dashboard.advisory.task3") },
    { day: t("dashboard.days.saturday"), task: t("dashboard.advisory.task4") },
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
        <h1>{t("dashboard.welcome")}</h1>
        <p className="text-gray-600 mt-1">{t("dashboard.overview")}</p>
      </motion.div>

      {/* Current Weather */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg opacity-90">{t("dashboard.currentWeather")}</h3>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-baseline mt-2"
              >
                <span className="text-5xl font-bold">{weatherData.current.temp}°</span>
                <span className="text-xl ml-2 opacity-90">C</span>
              </motion.div>
              <p className="mt-2 text-lg">{weatherData.current.condition}</p>
            </div>
            <motion.div
              animate={{
                rotate: [0, 10, 0, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "easeInOut",
              }}
            >
              <Cloud className="w-20 h-20 opacity-80" />
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/20">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5" />
              <div>
                <p className="text-sm opacity-80">{t("dashboard.humidity")}</p>
                <p className="font-semibold">{weatherData.current.humidity}%</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="w-5 h-5" />
              <div>
                <p className="text-sm opacity-80">{t("dashboard.windSpeed")}</p>
                <p className="font-semibold">{weatherData.current.wind} km/h</p>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* 5-Day Forecast */}
      <div>
        <h2 className="mb-4">{t("dashboard.forecast")}</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {weatherData.forecast.map((day, index) => {
            const Icon = day.icon;
            return (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card className="p-4 text-center hover:shadow-lg transition-shadow">
                  <p className="font-semibold mb-3">{day.day}</p>
                  <motion.div
                    animate={{
                      y: day.icon === CloudRain ? [0, -5, 0] : [0, -3, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: day.icon === CloudRain ? 1.5 : 3,
                    }}
                    className="flex justify-center mb-3"
                  >
                    <Icon
                      className={`w-10 h-10 ${
                        day.icon === Sun
                          ? "text-yellow-500"
                          : day.icon === CloudRain
                          ? "text-blue-500"
                          : "text-gray-500"
                      }`}
                    />
                  </motion.div>
                  <p className="text-xl font-bold">{day.temp}°C</p>
                  <p className="text-sm text-gray-600 mt-1">{day.condition}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Alerts Section */}
      <div>
        <h2 className="mb-4">{t("dashboard.activeAlerts")}</h2>
        <div className="space-y-3">
          {alerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Card
                className={`p-4 border-l-4 ${
                  alert.type === "high"
                    ? "border-red-500 bg-red-50"
                    : alert.type === "medium"
                    ? "border-yellow-500 bg-yellow-50"
                    : "border-blue-500 bg-blue-50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <motion.div
                    animate={
                      alert.type === "high"
                        ? {
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0],
                          }
                        : {}
                    }
                    transition={{
                      repeat: alert.type === "high" ? Infinity : 0,
                      duration: 1,
                    }}
                  >
                    <AlertCircle
                      className={`w-6 h-6 ${
                        alert.type === "high"
                          ? "text-red-600"
                          : alert.type === "medium"
                          ? "text-yellow-600"
                          : "text-blue-600"
                      }`}
                    />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{alert.title}</h3>
                    <p className="text-sm text-gray-700 mt-1">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-2">{alert.time}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Weekly Advisory */}
      <div>
        <h2 className="mb-4">{t("dashboard.weeklyAdvisory")}</h2>
        <Card className="p-6">
          <div className="space-y-4">
            {weeklyAdvisory.map((item, index) => (
              <motion.div
                key={item.day}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-start gap-4 pb-4 border-b last:border-b-0 last:pb-0"
              >
                <div className="bg-green-100 p-2 rounded-lg">
                  <Calendar className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-green-900">{item.day}</p>
                  <p className="text-sm text-gray-700 mt-1">{item.task}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
