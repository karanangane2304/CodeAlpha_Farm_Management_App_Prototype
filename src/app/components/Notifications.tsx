import { motion } from "motion/react";
import {
  Bell,
  CloudRain,
  Bug,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Info,
  Trash2,
} from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Notifications() {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "urgent",
      icon: AlertTriangle,
      title: t("notifications.messages.severeWeather"),
      message: t("notifications.messages.severeWeatherMsg"),
      time: `5 ${t("notifications.timeLabels.minutesAgo")}`,
      read: false,
    },
    {
      id: 2,
      type: "warning",
      icon: Bug,
      title: t("notifications.messages.pestOutbreak"),
      message: t("notifications.messages.pestOutbreakMsg"),
      time: `1 ${t("notifications.timeLabels.hourAgo")}`,
      read: false,
    },
    {
      id: 3,
      type: "info",
      icon: TrendingUp,
      title: t("notifications.messages.marketPriceUpdate"),
      message: t("notifications.messages.marketPriceUpdateMsg"),
      time: `3 ${t("notifications.timeLabels.hoursAgo")}`,
      read: false,
    },
    {
      id: 4,
      type: "success",
      icon: CheckCircle,
      title: t("notifications.messages.irrigationComplete"),
      message: t("notifications.messages.irrigationCompleteMsg"),
      time: `5 ${t("notifications.timeLabels.hoursAgo")}`,
      read: true,
    },
    {
      id: 5,
      type: "info",
      icon: CloudRain,
      title: t("notifications.messages.weatherForecast"),
      message: t("notifications.messages.weatherForecastMsg"),
      time: t("notifications.timeLabels.yesterday"),
      read: true,
    },
    {
      id: 6,
      type: "warning",
      icon: Info,
      title: t("notifications.messages.fertilizerReminder"),
      message: t("notifications.messages.fertilizerReminderMsg"),
      time: "2 days ago",
      read: true,
    },
  ]);

  const handleMarkAsRead = (id: number) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const handleDelete = (id: number) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((notif) => ({ ...notif, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "urgent":
        return {
          bg: "bg-red-50",
          border: "border-red-200",
          iconBg: "bg-red-100",
          iconColor: "text-red-600",
        };
      case "warning":
        return {
          bg: "bg-yellow-50",
          border: "border-yellow-200",
          iconBg: "bg-yellow-100",
          iconColor: "text-yellow-600",
        };
      case "success":
        return {
          bg: "bg-green-50",
          border: "border-green-200",
          iconBg: "bg-green-100",
          iconColor: "text-green-600",
        };
      default:
        return {
          bg: "bg-blue-50",
          border: "border-blue-200",
          iconBg: "bg-blue-100",
          iconColor: "text-blue-600",
        };
    }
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
        className="flex items-center justify-between"
      >
        <div>
          <div className="flex items-center gap-3">
            <h1>{t("notifications.title")}</h1>
            {unreadCount > 0 && (
              <motion.span
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold"
              >
                {unreadCount} new
              </motion.span>
            )}
          </div>
          <p className="text-gray-600 mt-1">{t("notifications.subtitle")}</p>
        </div>

        {unreadCount > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Button
              onClick={handleMarkAllAsRead}
              variant="outline"
              className="border-green-600 text-green-600 hover:bg-green-50"
            >
              {t("notifications.markAllRead")}
            </Button>
          </motion.div>
        )}
      </motion.div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map((notification, index) => {
          const Icon = notification.icon;
          const styles = getTypeStyles(notification.type);

          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{ scale: 1.01 }}
            >
              <Card
                className={`p-5 border-l-4 ${styles.border} ${
                  notification.read ? "opacity-60" : styles.bg
                } transition-all hover:shadow-md`}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    animate={
                      notification.type === "urgent" && !notification.read
                        ? {
                            scale: [1, 1.15, 1],
                            rotate: [0, -5, 5, 0],
                          }
                        : {}
                    }
                    transition={{
                      repeat: notification.type === "urgent" && !notification.read ? Infinity : 0,
                      duration: 1.5,
                    }}
                    className={`p-3 rounded-full ${styles.iconBg}`}
                  >
                    <Icon className={`w-6 h-6 ${styles.iconColor}`} />
                  </motion.div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{notification.title}</h3>
                          {!notification.read && (
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ repeat: Infinity, duration: 2 }}
                              className="w-2 h-2 bg-blue-600 rounded-full"
                            />
                          )}
                        </div>
                        <p className="text-gray-700 mb-2">{notification.message}</p>
                        <p className="text-sm text-gray-500">{notification.time}</p>
                      </div>

                      <div className="flex gap-2">
                        {!notification.read && (
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="text-green-600 hover:text-green-700 p-2"
                            title="Mark as read"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </motion.button>
                        )}
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleDelete(notification.id)}
                          className="text-red-500 hover:text-red-600 p-2"
                          title="Delete"
                        >
                          <Trash2 className="w-5 h-5" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Empty State */}
      {notifications.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-12 text-center">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="inline-block mb-4"
            >
              <Bell className="w-16 h-16 text-gray-400" />
            </motion.div>
            <h2 className="text-gray-600 mb-2">No Notifications</h2>
            <p className="text-gray-500">You're all caught up! Check back later.</p>
          </Card>
        </motion.div>
      )}

      {/* Notification Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50">
          <h3 className="mb-4">Notification Preferences</h3>
          <div className="space-y-3">
            {[
              { label: "Weather Alerts", checked: true },
              { label: "Pest & Disease Warnings", checked: true },
              { label: "Market Price Updates", checked: true },
              { label: "Irrigation Reminders", checked: false },
              { label: "Weekly Advisory", checked: true },
            ].map((pref, index) => (
              <motion.label
                key={pref.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                className="flex items-center gap-3 cursor-pointer p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors"
              >
                <input
                  type="checkbox"
                  defaultChecked={pref.checked}
                  className="w-5 h-5 text-green-600 rounded"
                />
                <span>{pref.label}</span>
              </motion.label>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}