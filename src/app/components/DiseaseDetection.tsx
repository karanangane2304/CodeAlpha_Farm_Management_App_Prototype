import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, Camera, Image as ImageIcon, CheckCircle, XCircle, Leaf } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function DiseaseDetection() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const { t } = useLanguage();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        analyzeImage();
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResult({
        disease: t("diseaseDetection.diseases.earlyBlight"),
        confidence: 94,
        severity: t("diseaseDetection.severityLevels.moderate"),
        affected_area: "35%",
        recommendations: [
          t("diseaseDetection.recommendationsList.removeLeaves"),
          t("diseaseDetection.recommendationsList.applyMancozeb"),
          t("diseaseDetection.recommendationsList.improveCirculation"),
          t("diseaseDetection.recommendationsList.avoidOverhead"),
          t("diseaseDetection.recommendationsList.monitorNeighboring"),
        ],
        prevention: [
          t("diseaseDetection.preventionList.maintainSpacing"),
          t("diseaseDetection.preventionList.cropRotation"),
          t("diseaseDetection.preventionList.resistantVarieties"),
          t("diseaseDetection.preventionList.sanitizeTools"),
        ],
      });
    }, 3000);
  };

  const handleReset = () => {
    setUploadedImage(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto relative">
      <div className="absolute top-6 right-6 z-10">
        <LanguageSwitcher />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>{t("diseaseDetection.title")}</h1>
        <p className="text-gray-600 mt-1">
          {t("diseaseDetection.subtitle")}
        </p>
      </motion.div>

      {/* Upload Area */}
      {!uploadedImage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8">
            <div className="text-center">
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="inline-block"
              >
                <div className="bg-green-100 p-6 rounded-full inline-block mb-4">
                  <Camera className="w-12 h-12 text-green-600" />
                </div>
              </motion.div>

              <h2 className="mb-2">{t("diseaseDetection.uploadImage")}</h2>
              <p className="text-gray-600 mb-6">
                {t("diseaseDetection.dragDrop")}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <label htmlFor="file-upload">
                  <Button
                    type="button"
                    className="bg-green-600 hover:bg-green-700 text-white cursor-pointer"
                    onClick={() => document.getElementById("file-upload")?.click()}
                  >
                    <Upload className="w-5 h-5 mr-2" />
                    {t("diseaseDetection.uploadImage")}
                  </Button>
                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <Button variant="outline" className="border-green-600 text-green-600">
                  <Camera className="w-5 h-5 mr-2" />
                  Take Photo
                </Button>
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <h3 className="text-sm font-semibold mb-2">📸 Tips for Best Results:</h3>
                <ul className="text-sm text-gray-700 space-y-1 text-left max-w-md mx-auto">
                  <li>• Use good lighting conditions</li>
                  <li>• Focus on the affected area</li>
                  <li>• Capture from multiple angles if needed</li>
                  <li>• Ensure the image is clear and not blurry</li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Analysis in Progress */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className="p-8">
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "linear",
                  }}
                  className="inline-block mb-4"
                >
                  <div className="w-20 h-20 border-4 border-green-600 border-t-transparent rounded-full" />
                </motion.div>

                <h2 className="mb-2">{t("diseaseDetection.analyzing")}...</h2>
                <p className="text-gray-600">
                  Our AI is examining your crop for potential diseases
                </p>

                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3 }}
                  className="mt-6 h-2 bg-gray-200 rounded-full overflow-hidden max-w-md mx-auto"
                >
                  <div className="h-full bg-gradient-to-r from-green-400 to-green-600" />
                </motion.div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Analysis Results */}
      <AnimatePresence>
        {analysisResult && uploadedImage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-6"
          >
            {/* Uploaded Image Preview */}
            <Card className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="mb-3">Uploaded Image</h3>
                  <img
                    src={uploadedImage}
                    alt="Uploaded crop"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>

                <div className="flex flex-col justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-lg border-2 border-red-200"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <XCircle className="w-8 h-8 text-red-600" />
                      <div>
                        <h2 className="text-red-900">{analysisResult.disease}</h2>
                        <p className="text-sm text-red-700">{t("diseaseDetection.detected")}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">{t("diseaseDetection.confidence")}</span>
                        <span className="font-bold text-lg">{analysisResult.confidence}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">{t("diseaseDetection.severity")}</span>
                        <span className="font-semibold text-orange-600">
                          {analysisResult.severity}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">{t("diseaseDetection.affectedArea")}</span>
                        <span className="font-semibold">{analysisResult.affected_area}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </Card>

            {/* Treatment Recommendations */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Leaf className="w-5 h-5 text-green-600" />
                  <h2>{t("diseaseDetection.recommendations")}</h2>
                </div>

                <div className="space-y-3">
                  {analysisResult.recommendations.map((rec: string, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-green-50 rounded-lg"
                    >
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <p className="text-gray-800">{rec}</p>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Prevention Tips */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="p-6">
                <h3 className="mb-4">{t("diseaseDetection.prevention")}</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {analysisResult.prevention.map((tip: string, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg"
                    >
                      <span className="text-blue-600">💡</span>
                      <p className="text-sm text-gray-700">{tip}</p>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-4 justify-center"
            >
              <Button
                onClick={handleReset}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Upload className="w-5 h-5 mr-2" />
                {t("diseaseDetection.resetAnalysis")}
              </Button>
              <Button variant="outline">
                Save Report
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}