import { motion } from "motion/react";
import { AlertTriangle, MapPin, Clock, Phone, Users, Shield } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function EmergencyAlert() {
  const [showDetails, setShowDetails] = useState(false);
  const { t } = useLanguage();

  const emergencyData = {
    title: t("emergencyAlert.emergency.criticalPestOutbreak"),
    threat: t("emergencyAlert.emergency.desertLocust"),
    severity: t("emergencyAlert.status.extreme"),
    location: `15${t("emergencyAlert.emergency.kmNorth")} Nashik`,
    reportedTime: `2 ${t("emergencyAlert.emergency.hoursAgo")}`,
    affectedRadius: "50km",
    description: t("emergencyAlert.emergency.description"),
    immediateActions: [
      t("emergencyAlert.actions.activatePestControl"),
      t("emergencyAlert.actions.coverCrops"),
      t("emergencyAlert.actions.prepareSpraying"),
      t("emergencyAlert.actions.coordinateFarmers"),
      t("emergencyAlert.actions.contactAgriOffice"),
    ],
    resources: [
      {
        title: t("emergencyAlert.resources.emergencyHotline"),
        value: "1800-123-4567",
        icon: Phone,
      },
      {
        title: t("emergencyAlert.resources.affectedFarmers"),
        value: "2,847",
        icon: Users,
      },
      {
        title: t("emergencyAlert.resources.responseTeams"),
        value: `12 ${t("emergencyAlert.resources.active")}`,
        icon: Shield,
      },
    ],
  };

  return (
    <div className="min-h-screen p-6 relative">
      <div className="absolute top-6 right-6 z-10">
        <LanguageSwitcher />
      </div>

      {/* Flashing Alert Container */}
      <motion.div
        animate={{
          boxShadow: [
            "0 0 0 0 rgba(239, 68, 68, 0)",
            "0 0 0 8px rgba(239, 68, 68, 0.4)",
            "0 0 0 16px rgba(239, 68, 68, 0)",
          ],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="max-w-4xl mx-auto"
      >
        <motion.div
          animate={{
            borderColor: ["#ef4444", "#dc2626", "#ef4444"],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="border-4 rounded-lg overflow-hidden"
        >
          <Card className="bg-gradient-to-br from-red-50 to-orange-50">
            {/* Header */}
            <div className="bg-red-600 p-6 text-white">
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, -3, 3, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="flex items-center justify-center gap-3 mb-4"
              >
                <AlertTriangle className="w-12 h-12" />
                <div>
                  <motion.h1
                    animate={{
                      opacity: [1, 0.8, 1],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                    }}
                    className="text-white"
                  >
                    {emergencyData.title}
                  </motion.h1>
                  <p className="text-red-100 text-lg">{emergencyData.threat}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center justify-center gap-6 text-sm"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{emergencyData.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{emergencyData.reportedTime}</span>
                </div>
              </motion.div>
            </div>

            {/* Severity Badge */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
              }}
              className="flex justify-center -mt-6 mb-6"
            >
              <div className="bg-red-600 text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg border-4 border-white">
                SEVERITY: {emergencyData.severity}
              </div>
            </motion.div>

            <div className="p-6 space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                {emergencyData.resources.map((resource, index) => {
                  const Icon = resource.icon;
                  return (
                    <motion.div
                      key={resource.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <Card className="p-4 text-center bg-white border-2 border-red-200">
                        <Icon className="w-6 h-6 mx-auto mb-2 text-red-600" />
                        <p className="text-xs text-gray-600 mb-1">{resource.title}</p>
                        <p className="font-bold text-lg">{resource.value}</p>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Card className="p-5 bg-white border-2 border-red-200">
                  <h2 className="mb-3 text-red-900">Situation Overview</h2>
                  <p className="text-gray-700 leading-relaxed">
                    {emergencyData.description}
                  </p>
                  <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                    <p className="text-sm text-red-800">
                      <strong>Affected Radius:</strong> {emergencyData.affectedRadius} - All
                      farmers within this area should take immediate action.
                    </p>
                  </div>
                </Card>
              </motion.div>

              {/* View Details Button */}
              {!showDetails && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex justify-center"
                >
                  <Button
                    onClick={() => setShowDetails(true)}
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg"
                    style={{
                      boxShadow: "0 0 20px rgba(239, 68, 68, 0.5)",
                    }}
                  >
                    <motion.span
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1,
                      }}
                    >
                      {t("emergencyAlert.viewDetails")} →
                    </motion.span>
                  </Button>
                </motion.div>
              )}

              {/* Emergency Actions (shown after clicking button) */}
              {showDetails && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <Card className="p-6 bg-white border-2 border-orange-200">
                    <h2 className="mb-4 text-red-900">{t("emergencyAlert.immediateActions")}</h2>
                    <div className="space-y-3">
                      {emergencyData.immediateActions.map((action, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.7 + index * 0.1 }}
                          className="flex items-start gap-3 p-4 bg-orange-50 rounded-lg border border-orange-200"
                        >
                          <div className="bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                            {index + 1}
                          </div>
                          <p className="text-gray-800 flex-1">{action}</p>
                        </motion.div>
                      ))}
                    </div>
                  </Card>

                  {/* Contact Support */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    <Card className="p-6 bg-gradient-to-r from-green-600 to-green-700 text-white">
                      <div className="text-center">
                        <Phone className="w-10 h-10 mx-auto mb-3" />
                        <h3 className="text-white mb-2">{t("emergencyAlert.contactHelp")}</h3>
                        <p className="text-green-100 mb-4">
                          Call our 24/7 emergency helpline
                        </p>
                        <motion.a
                          href={`tel:${emergencyData.resources[0].value}`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-block bg-white text-green-700 px-8 py-3 rounded-lg font-bold text-xl hover:bg-green-50 transition-colors"
                        >
                          📞 {emergencyData.resources[0].value}
                        </motion.a>
                      </div>
                    </Card>
                  </motion.div>

                  {/* Additional Resources */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                  >
                    <Card className="p-6 bg-blue-50 border-2 border-blue-200">
                      <h3 className="mb-4">Additional Resources</h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {[
                          "Download Emergency Response Guide",
                          "View Pesticide Application Instructions",
                          "Contact Nearest Response Team",
                          "Join Farmer Coordination Network",
                        ].map((resource, index) => (
                          <motion.button
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.5 + index * 0.05 }}
                            whileHover={{ scale: 1.02 }}
                            className="p-3 bg-white rounded-lg border border-blue-200 hover:border-blue-400 transition-colors text-left text-sm"
                          >
                            {resource} →
                          </motion.button>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}