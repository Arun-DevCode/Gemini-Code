import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import BarChart from "./components/BarChart.jsx";
import { RouterProvider } from "react-router";
import AppRouter from "./router/AppRouter.jsx";
import UserLists from "./components/UserLists.jsx";
import MapView from "./components/MapView";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={AppRouter} />
  </StrictMode>,
);
