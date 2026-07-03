import { Outlet, useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  TrendingUp,
  Leaf,
  Bug,
  Bell,
  AlertTriangle,
  Lightbulb,
  LogOut,
  Menu,
  X,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Calculator,
} from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTutorialsExpanded, setIsTutorialsExpanded] = useState(false);
  const { t } = useLanguage();

  const menuItems = [
    { path: "/dashboard", icon: LayoutDashboard, label: t("nav.dashboard") },
    { path: "/market-prices", icon: TrendingUp, label: t("nav.marketPrices") },
    { path: "/crop-advisory", icon: Leaf, label: t("nav.cropAdvisory") },
    { path: "/disease-detection", icon: Bug, label: t("nav.diseaseDetection") },
    { path: "/notifications", icon: Bell, label: t("nav.notifications") },
    { path: "/emergency-alert", icon: AlertTriangle, label: t("nav.emergencyAlert") },
    { path: "/daily-tips", icon: Lightbulb, label: t("nav.dailyTips") },
    { path: "/yield-prediction", icon: Calculator, label: t("nav.yieldPrediction") },
  ];

  const tutorialCategories = [
    { path: "/tutorials?category=cropYield", label: t("tutorials.categories.cropYield") },
    { path: "/tutorials?category=homeFarming", label: t("tutorials.categories.homeFarming") },
    { path: "/tutorials?category=fertilizerIrrigation", label: t("tutorials.categories.fertilizerIrrigation") },
    { path: "/tutorials?category=marketSelling", label: t("tutorials.categories.marketSelling") },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <motion.aside
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3 }}
        className="hidden md:flex md:flex-col w-64 bg-green-900 text-white fixed h-screen"
      >
        <div className="p-6 border-b border-green-800">
          <div className="flex items-center gap-3">
            <div className="bg-green-600 p-2 rounded-lg">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-semibold">{t("common.appName")}</h2>
              <p className="text-xs text-green-300">{t("common.tagline")}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <motion.button
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-green-600 text-white"
                    : "text-green-100 hover:bg-green-800"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
                {item.path === "/notifications" && (
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-0.5"
                  >
                    3
                  </motion.span>
                )}
              </motion.button>
            );
          })}

          {/* Tutorials Section with Subcategories */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: menuItems.length * 0.05 }}
            className="mt-2"
          >
            <button
              onClick={() => setIsTutorialsExpanded(!isTutorialsExpanded)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                location.pathname === "/tutorials"
                  ? "bg-green-600 text-white"
                  : "text-green-100 hover:bg-green-800"
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span className="flex-1 text-left">{t("nav.tutorials")}</span>
              {isTutorialsExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>

            {/* Subcategories */}
            {isTutorialsExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="ml-4 mt-1 space-y-1"
              >
                <button
                  onClick={() => navigate("/tutorials")}
                  className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-green-100 hover:bg-green-800 transition-colors text-sm"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span>{t("tutorials.filters.all")}</span>
                </button>
                {tutorialCategories.map((category, idx) => (
                  <button
                    key={idx}
                    onClick={() => navigate(category.path)}
                    className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-green-100 hover:bg-green-800 transition-colors text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span>{category.label}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </motion.div>
        </nav>

        <div className="p-4 border-t border-green-800 space-y-3">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-green-100 hover:bg-green-800 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>{t("common.logout")}</span>
          </button>
        </div>
      </motion.aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-green-900 text-white z-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="bg-green-600 p-2 rounded-lg">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="font-semibold">{t("common.appName")}</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden fixed inset-0 bg-green-900 text-white z-40 pt-20 pb-6 px-4 overflow-y-auto"
        >
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? "bg-green-600 text-white"
                      : "text-green-100 hover:bg-green-800"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Tutorials Section for Mobile */}
            <div className="mt-2">
              <button
                onClick={() => setIsTutorialsExpanded(!isTutorialsExpanded)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  location.pathname === "/tutorials"
                    ? "bg-green-600 text-white"
                    : "text-green-100 hover:bg-green-800"
                }`}
              >
                <BookOpen className="w-5 h-5" />
                <span className="flex-1 text-left">{t("nav.tutorials")}</span>
                {isTutorialsExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>

              {isTutorialsExpanded && (
                <div className="ml-4 mt-1 space-y-1">
                  <button
                    onClick={() => {
                      navigate("/tutorials");
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-green-100 hover:bg-green-800 transition-colors text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span>{t("tutorials.filters.all")}</span>
                  </button>
                  {tutorialCategories.map((category, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        navigate(category.path);
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-green-100 hover:bg-green-800 transition-colors text-sm"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      <span>{category.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-green-100 hover:bg-green-800 transition-colors mt-4"
            >
              <LogOut className="w-5 h-5" />
              <span>{t("common.logout")}</span>
            </button>
          </nav>
        </motion.div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pt-16 md:pt-0">
        <Outlet />
      </main>
    </div>
  );
}