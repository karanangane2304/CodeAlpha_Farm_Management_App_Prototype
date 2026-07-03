import { createBrowserRouter } from "react-router";
import { Register } from "./components/Register";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { MarketPrices } from "./components/MarketPrices";
import { CropAdvisory } from "./components/CropAdvisory";
import { DiseaseDetection } from "./components/DiseaseDetection";
import { Notifications } from "./components/Notifications";
import { EmergencyAlert } from "./components/EmergencyAlert";
import { DailyCropTips } from "./components/DailyCropTips";
import { TutorialsHub } from "./components/TutorialsHub";
import { YieldPrediction } from "./components/YieldPrediction";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "market-prices",
        element: <MarketPrices />,
      },
      {
        path: "crop-advisory",
        element: <CropAdvisory />,
      },
      {
        path: "disease-detection",
        element: <DiseaseDetection />,
      },
      {
        path: "notifications",
        element: <Notifications />,
      },
      {
        path: "emergency-alert",
        element: <EmergencyAlert />,
      },
      {
        path: "daily-tips",
        element: <DailyCropTips />,
      },
      {
        path: "tutorials",
        element: <TutorialsHub />,
      },
      {
        path: "yield-prediction",
        element: <YieldPrediction />,
      },
    ],
  },
]);
