import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Sprout, User, Mail, Phone, MapPin, Lock } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useLanguage } from "../contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Register() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [completedFields, setCompletedFields] = useState<Set<string>>(new Set());
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (value.trim()) {
      setCompletedFields(new Set(completedFields).add(field));
    } else {
      const newCompleted = new Set(completedFields);
      newCompleted.delete(field);
      setCompletedFields(newCompleted);
    }
  };

  const allFieldsCompleted = Object.values(formData).every((val) => val.trim() !== "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  const fields = [
    { name: "name", label: t("register.fullName"), icon: User, type: "text" },
    { name: "email", label: "Email", icon: Mail, type: "email" },
    { name: "phone", label: t("register.mobile"), icon: Phone, type: "tel" },
    { name: "location", label: t("register.location"), icon: MapPin, type: "text" },
    { name: "password", label: t("login.password"), icon: Lock, type: "password" },
    { name: "confirmPassword", label: t("login.password"), icon: Lock, type: "password" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex items-center justify-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="bg-green-600 p-3 rounded-full"
            >
              <Sprout className="w-8 h-8 text-white" />
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-2"
          >
            {t("register.title")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-gray-600 mb-6"
          >
            {t("register.subtitle")}
          </motion.p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field, index) => {
              const Icon = field.icon;
              const isCompleted = completedFields.has(field.name);
              const isFocused = focusedField === field.name;

              return (
                <motion.div
                  key={field.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index + 0.5 }}
                >
                  <Label htmlFor={field.name}>{field.label}</Label>
                  <div className="relative mt-1">
                    <motion.div
                      animate={{
                        scale: isFocused ? 1.1 : 1,
                        color: isCompleted ? "#16a34a" : "#9ca3af",
                      }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <Input
                      id={field.name}
                      type={field.type}
                      value={formData[field.name as keyof typeof formData]}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      onFocus={() => setFocusedField(field.name)}
                      onBlur={() => setFocusedField(null)}
                      className="pl-10"
                      style={{
                        borderColor: isCompleted ? "#16a34a" : isFocused ? "#16a34a" : "",
                        transition: "border-color 0.3s ease",
                      }}
                    />
                    {isCompleted && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                      >
                        <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                          <svg
                            className="w-3 h-3 text-white"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path d="M5 13l4 4L19 7"></path>
                          </svg>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: allFieldsCompleted ? 1 : 0.5,
                y: allFieldsCompleted ? 0 : 20,
              }}
              transition={{ duration: 0.3 }}
            >
              <Button
                type="submit"
                disabled={!allFieldsCompleted}
                className="w-full bg-green-600 hover:bg-green-700 text-white mt-6"
              >
                <motion.span
                  animate={{
                    x: allFieldsCompleted ? [0, 5, 0] : 0,
                  }}
                  transition={{
                    repeat: allFieldsCompleted ? Infinity : 0,
                    duration: 1.5,
                  }}
                >
                  {t("register.register")} →
                </motion.span>
              </Button>
            </motion.div>
          </form>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center mt-6 text-sm text-gray-600"
          >
            {t("register.alreadyAccount")}{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-green-600 hover:text-green-700 font-semibold"
            >
              {t("register.login")}
            </button>
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}
