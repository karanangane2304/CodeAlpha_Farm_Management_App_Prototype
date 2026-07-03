import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Sprout, Phone, Lock } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Login() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [isReady, setIsReady] = useState(false);

  const checkFormReady = (mobileVal: string, passwordVal: string) => {
    setIsReady(mobileVal.trim() !== "" && passwordVal.trim() !== "");
  };

  const handleMobileChange = (value: string) => {
    setMobile(value);
    checkFormReady(value, password);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    checkFormReady(mobile, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-green-900 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-green-950/50 backdrop-blur-lg rounded-lg shadow-2xl p-8 border border-green-700/30">
          <div className="flex items-center justify-center mb-8">
            <motion.div
              initial={{ rotate: -180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-green-600 p-3 rounded-full"
            >
              <Sprout className="w-10 h-10 text-white" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h1 className="text-center mb-2 text-white">{t("login.title")}</h1>
            <p className="text-center text-green-300 mb-8">
              {t("login.subtitle")}
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Label htmlFor="mobile" className="text-green-100">
                {t("login.mobile")}
              </Label>
              <div className="relative mt-1">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-400" />
                <Input
                  id="mobile"
                  type="tel"
                  value={mobile}
                  onChange={(e) => handleMobileChange(e.target.value)}
                  className="pl-10 bg-green-950/70 border-green-700 text-white placeholder:text-green-500"
                  placeholder={t("login.mobile")}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Label htmlFor="password" className="text-green-100">
                {t("login.password")}
              </Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-400" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  className="pl-10 bg-green-950/70 border-green-700 text-white placeholder:text-green-500"
                  placeholder={t("login.password")}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-between text-sm"
            >
              <label className="flex items-center text-green-300 cursor-pointer">
                <input type="checkbox" className="mr-2" />
                Remember me
              </label>
              <button type="button" className="text-green-400 hover:text-green-300">
                {t("login.forgotPassword")}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <Button
                type="submit"
                disabled={!isReady}
                className="w-full bg-green-600 hover:bg-green-700 text-white mt-4 relative overflow-hidden"
                style={{
                  boxShadow: isReady ? "0 0 20px rgba(22, 163, 74, 0.4)" : "none",
                  transition: "box-shadow 0.3s ease",
                }}
              >
                <motion.span
                  animate={{
                    opacity: isReady ? [1, 0.7, 1] : 1,
                  }}
                  transition={{
                    repeat: isReady ? Infinity : 0,
                    duration: 2,
                  }}
                >
                  {t("login.login")}
                </motion.span>
              </Button>
            </motion.div>
          </form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-center"
          >
            <p className="text-green-300 text-sm">
              {t("login.noAccount")}{" "}
              <button
                onClick={() => navigate("/")}
                className="text-green-400 hover:text-green-300 font-semibold"
              >
                {t("login.register")}
              </button>
            </p>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-6 text-green-400 text-sm"
        >
          🌾 Empowering farmers with data-driven insights
        </motion.p>
      </motion.div>
    </div>
  );
}
