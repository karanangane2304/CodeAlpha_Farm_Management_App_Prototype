import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Calculator, Droplet, Thermometer, Sprout, MapPin } from "lucide-react";
import { useNavigate } from "react-router";
import { useLanguage } from "../contexts/LanguageContext";

interface YieldResult {
  estimatedYield: number;
  quality: string;
  confidence: number;
  recommendations: string[];
}

export function YieldPrediction() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState<string>("");
  const [soilMoisture, setSoilMoisture] = useState<string>("");
  const [temperature, setTemperature] = useState<string>("");
  const [fertilizer, setFertilizer] = useState<string>("");
  const [landSize, setLandSize] = useState<string>("");
  const [yieldResult, setYieldResult] = useState<YieldResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const crops = [
    { id: "wheat", name: t("yieldPrediction.crops.wheat") },
    { id: "rice", name: t("yieldPrediction.crops.rice") },
    { id: "cotton", name: t("yieldPrediction.crops.cotton") },
  ];

  const calculateYield = () => {
    if (!selectedCrop || !soilMoisture || !temperature || !fertilizer || !landSize) {
      return;
    }

    setIsCalculating(true);

    setTimeout(() => {
      const moisture = parseFloat(soilMoisture);
      const temp = parseFloat(temperature);
      const fert = parseFloat(fertilizer);
      const land = parseFloat(landSize);

      let baseYield = 0;
      let optimalMoisture = 0;
      let optimalTemp = 0;

      if (selectedCrop === "wheat") {
        baseYield = 40;
        optimalMoisture = 65;
        optimalTemp = 25;
      } else if (selectedCrop === "rice") {
        baseYield = 50;
        optimalMoisture = 80;
        optimalTemp = 30;
      } else if (selectedCrop === "cotton") {
        baseYield = 30;
        optimalMoisture = 60;
        optimalTemp = 28;
      }

      const moistureFactor = 1 - Math.abs(moisture - optimalMoisture) / 100;
      const tempFactor = 1 - Math.abs(temp - optimalTemp) / 50;
      const fertFactor = Math.min(fert / 15, 1.2);

      const yieldPerBigha = baseYield * moistureFactor * tempFactor * fertFactor;
      const totalYield = yieldPerBigha * land;

      const confidence = (moistureFactor + tempFactor + Math.min(fertFactor, 1)) / 3 * 100;

      let quality = "Good";
      let recommendations = [];

      if (confidence > 80) {
        quality = t("yieldPrediction.quality.excellent");
      } else if (confidence > 60) {
        quality = t("yieldPrediction.quality.good");
      } else if (confidence > 40) {
        quality = t("yieldPrediction.quality.average");
      } else {
        quality = t("yieldPrediction.quality.poor");
      }

      if (Math.abs(moisture - optimalMoisture) > 15) {
        if (moisture < optimalMoisture) {
          recommendations.push(t("yieldPrediction.recommendations.increaseMoisture"));
        } else {
          recommendations.push(t("yieldPrediction.recommendations.decreaseMoisture"));
        }
      }

      if (Math.abs(temp - optimalTemp) > 5) {
        if (temp < optimalTemp) {
          recommendations.push(t("yieldPrediction.recommendations.protectFromCold"));
        } else {
          recommendations.push(t("yieldPrediction.recommendations.provideShade"));
        }
      }

      if (fert < 10) {
        recommendations.push(t("yieldPrediction.recommendations.increaseFertilizer"));
      } else if (fert > 20) {
        recommendations.push(t("yieldPrediction.recommendations.reduceFertilizer"));
      }

      if (recommendations.length === 0) {
        recommendations.push(t("yieldPrediction.recommendations.optimal"));
      }

      setYieldResult({
        estimatedYield: Math.round(totalYield * 10) / 10,
        quality,
        confidence: Math.round(confidence),
        recommendations,
      });

      setIsCalculating(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b border-gray-200 sticky top-0 z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <div>
              <h1 className="font-semibold text-gray-900">{t("yieldPrediction.title")}</h1>
              <p className="text-sm text-gray-600">{t("yieldPrediction.subtitle")}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Sprout className="w-5 h-5 text-green-600" />
              {t("yieldPrediction.enterData")}
            </h2>

            {/* Crop Type Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                {t("yieldPrediction.cropType")}
              </label>
              <div className="grid grid-cols-3 gap-3">
                {crops.map((crop) => (
                  <motion.button
                    key={crop.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCrop(crop.id)}
                    className={`py-3 px-4 rounded-xl font-medium transition-all ${
                      selectedCrop === crop.id
                        ? "bg-green-600 text-white shadow-md"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {crop.name}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Soil Moisture */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Droplet className="w-4 h-4 text-blue-500" />
                {t("yieldPrediction.soilMoisture")}
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={soilMoisture}
                  onChange={(e) => setSoilMoisture(e.target.value)}
                  placeholder="60"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-100 p-2 rounded-lg">
                  <Droplet className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </div>

            {/* Temperature */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-red-500" />
                {t("yieldPrediction.temperature")}
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                  placeholder="28"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-red-100 p-2 rounded-lg">
                  <Thermometer className="w-5 h-5 text-red-600" />
                </div>
              </div>
            </div>

            {/* Fertilizer */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("yieldPrediction.fertilizer")}
              </label>
              <input
                type="number"
                value={fertilizer}
                onChange={(e) => setFertilizer(e.target.value)}
                placeholder="10"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Land Size */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-green-600" />
                {t("yieldPrediction.landSize")}
              </label>
              <input
                type="number"
                value={landSize}
                onChange={(e) => setLandSize(e.target.value)}
                placeholder="5"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Calculate Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={calculateYield}
              disabled={
                !selectedCrop ||
                !soilMoisture ||
                !temperature ||
                !fertilizer ||
                !landSize ||
                isCalculating
              }
              className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {isCalculating ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  {t("yieldPrediction.calculating")}
                </>
              ) : (
                <>
                  <Calculator className="w-5 h-5" />
                  {t("yieldPrediction.calculate")}
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {yieldResult ? (
              <>
                {/* Yield Card */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl shadow-xl p-6 text-white"
                >
                  <h3 className="text-sm opacity-90 mb-2">{t("yieldPrediction.estimatedYield")}</h3>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="text-5xl font-bold mb-1"
                  >
                    {yieldResult.estimatedYield}
                  </motion.div>
                  <div className="text-lg opacity-90">{t("yieldPrediction.quintals")}</div>
                </motion.div>

                {/* Quality & Confidence */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-xl shadow-lg p-5 border border-gray-200"
                  >
                    <div className="text-sm text-gray-600 mb-2">{t("yieldPrediction.qualityLabel")}</div>
                    <div className="text-2xl font-bold text-gray-900">{yieldResult.quality}</div>
                  </motion.div>

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white rounded-xl shadow-lg p-5 border border-gray-200"
                  >
                    <div className="text-sm text-gray-600 mb-2">{t("yieldPrediction.confidence")}</div>
                    <div className="text-2xl font-bold text-gray-900">{yieldResult.confidence}%</div>
                  </motion.div>
                </div>

                {/* Recommendations */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
                >
                  <h3 className="font-semibold text-gray-900 mb-4">
                    {t("yieldPrediction.recommendationsTitle")}
                  </h3>
                  <div className="space-y-3">
                    {yieldResult.recommendations.map((rec, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.7 + idx * 0.1 }}
                        className="flex items-start gap-3 p-3 bg-green-50 rounded-lg"
                      >
                        <div className="w-2 h-2 bg-green-600 rounded-full mt-2" />
                        <p className="text-sm text-gray-700 flex-1">{rec}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-2xl shadow-lg p-12 border border-gray-200 flex flex-col items-center justify-center text-center"
              >
                <div className="bg-green-100 p-4 rounded-full mb-4">
                  <Calculator className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {t("yieldPrediction.noResults")}
                </h3>
                <p className="text-sm text-gray-600">{t("yieldPrediction.fillForm")}</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
