import { motion } from "motion/react";
import {
  Leaf,
  Droplets,
  ThermometerSun,
  Bug,
  Sprout,
  Calendar,
  AlertTriangle,
} from "lucide-react";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function CropAdvisory() {
  const [selectedCrop, setSelectedCrop] = useState("tomato");
  const { t } = useLanguage();

  const crops = [
    { id: "tomato", name: t("cropAdvisory.crops.tomato"), icon: "🍅" },
    { id: "wheat", name: t("cropAdvisory.crops.wheat"), icon: "🌾" },
    { id: "rice", name: t("cropAdvisory.crops.rice"), icon: "🌾" },
    { id: "cotton", name: t("cropAdvisory.crops.cotton"), icon: "🌱" },
  ];

  const cropData: Record<string, any> = {
    tomato: {
      stage: t("cropAdvisory.stages.flowering"),
      progress: 65,
      daysToHarvest: 35,
      wateringSchedule: "Every 2 days, 25mm",
      fertilizer: "Apply NPK 19:19:19 @ 25kg/acre",
      pestAlerts: [
        {
          id: 1,
          severity: "high",
          pest: t("cropAdvisory.pest.whitefly"),
          description: t("cropAdvisory.pest.highInfestation"),
          action: t("cropAdvisory.pest.applyImidacloprid"),
        },
        {
          id: 2,
          severity: "medium",
          pest: t("cropAdvisory.pest.earlyBlight"),
          description: t("cropAdvisory.pest.moderateRisk"),
          action: t("cropAdvisory.pest.sprayMancozeb"),
        },
      ],
      tasks: [
        "Remove side shoots weekly",
        "Check for fruit ripeness daily",
        "Monitor soil moisture levels",
        "Inspect for pest damage",
      ],
    },
    wheat: {
      stage: "Grain Filling",
      progress: 80,
      daysToHarvest: 20,
      wateringSchedule: "Light irrigation every 4 days",
      fertilizer: "Apply Urea @ 40kg/acre",
      pestAlerts: [
        {
          id: 1,
          severity: "low",
          pest: "Rust",
          description: "Low risk currently",
          action: "Regular monitoring recommended",
        },
      ],
      tasks: [
        "Check grain moisture content",
        "Prepare harvesting equipment",
        "Monitor weather for harvest timing",
        "Arrange storage facilities",
      ],
    },
  };

  const currentCropData = cropData[selectedCrop] || cropData.tomato;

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
        <h1>{t("cropAdvisory.title")}</h1>
        <p className="text-gray-600 mt-1">
          {t("cropAdvisory.subtitle")}
        </p>
      </motion.div>

      {/* Crop Selection */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {crops.map((crop, index) => (
          <motion.button
            key={crop.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedCrop(crop.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg border-2 transition-all whitespace-nowrap ${
              selectedCrop === crop.id
                ? "bg-green-600 text-white border-green-600"
                : "bg-white text-gray-700 border-gray-300 hover:border-green-600"
            }`}
          >
            <span className="text-2xl">{crop.icon}</span>
            <span className="font-semibold">{crop.name}</span>
          </motion.button>
        ))}
      </div>

      {/* Growth Stage Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-green-600 p-3 rounded-full">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2>{t("cropAdvisory.growthStage")}</h2>
                <p className="text-2xl font-bold text-green-700 mt-1">
                  {currentCropData.stage}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">{t("cropAdvisory.daysToHarvest")}</p>
              <p className="text-3xl font-bold text-green-600">
                {currentCropData.daysToHarvest}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold">{t("cropAdvisory.progress")}</span>
              <span className="text-sm font-semibold text-green-600">
                {currentCropData.progress}%
              </span>
            </div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.4 }}
            >
              <Progress value={currentCropData.progress} className="h-3" />
            </motion.div>
          </div>

          {/* Growth Stages Timeline */}
          <div className="mt-6 pt-6 border-t border-green-200">
            <div className="flex justify-between text-sm">
              {["Germination", "Vegetative", "Flowering", "Fruiting", "Harvest"].map(
                (stage, index) => (
                  <div
                    key={stage}
                    className={`flex flex-col items-center ${
                      index * 25 <= currentCropData.progress
                        ? "text-green-600"
                        : "text-gray-400"
                    }`}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className={`w-3 h-3 rounded-full mb-2 ${
                        index * 25 <= currentCropData.progress
                          ? "bg-green-600"
                          : "bg-gray-300"
                      }`}
                    />
                    <span className="text-xs text-center hidden md:block">
                      {stage}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Care Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-5 h-full">
            <div className="flex items-center gap-2 mb-4">
              <Droplets className="w-5 h-5 text-blue-600" />
              <h3>{t("cropAdvisory.irrigation")}</h3>
            </div>
            <p className="text-gray-700">{currentCropData.wateringSchedule}</p>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                💡 Adjust based on soil moisture and rainfall
              </p>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-5 h-full">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-5 h-5 text-green-600" />
              <h3>{t("cropAdvisory.fertilizers")}</h3>
            </div>
            <p className="text-gray-700">{currentCropData.fertilizer}</p>
            <div className="mt-4 p-3 bg-green-50 rounded-lg">
              <p className="text-sm text-green-700">
                💡 Apply in the early morning for best results
              </p>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Pest Alerts */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Bug className="w-5 h-5 text-red-600" />
          <h2>{t("cropAdvisory.pestControl")}</h2>
        </div>

        <div className="space-y-3">
          {currentCropData.pestAlerts.map((alert: any, index: number) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <Card
                className={`p-5 border-l-4 ${
                  alert.severity === "high"
                    ? "border-red-500 bg-red-50"
                    : alert.severity === "medium"
                    ? "border-yellow-500 bg-yellow-50"
                    : "border-blue-500 bg-blue-50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <motion.div
                    animate={
                      alert.severity === "high"
                        ? {
                            scale: [1, 1.2, 1],
                            rotate: [0, 10, -10, 0],
                          }
                        : {}
                    }
                    transition={{
                      repeat: alert.severity === "high" ? Infinity : 0,
                      duration: 1.5,
                    }}
                  >
                    <AlertTriangle
                      className={`w-6 h-6 ${
                        alert.severity === "high"
                          ? "text-red-600"
                          : alert.severity === "medium"
                          ? "text-yellow-600"
                          : "text-blue-600"
                      }`}
                    />
                  </motion.div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{alert.pest}</h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          alert.severity === "high"
                            ? "bg-red-200 text-red-700"
                            : alert.severity === "medium"
                            ? "bg-yellow-200 text-yellow-700"
                            : "bg-blue-200 text-blue-700"
                        }`}
                      >
                        {alert.severity.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">
                      {alert.description}
                    </p>
                    <div className="bg-white p-3 rounded border border-gray-200">
                      <p className="text-sm">
                        <span className="font-semibold">Action Required:</span>{" "}
                        {alert.action}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Weekly Tasks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-green-600" />
            <h2>This Week's Tasks</h2>
          </div>
          <div className="space-y-3">
            {currentCropData.tasks.map((task: string, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <input
                  type="checkbox"
                  className="w-5 h-5 text-green-600 rounded"
                />
                <span>{task}</span>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}