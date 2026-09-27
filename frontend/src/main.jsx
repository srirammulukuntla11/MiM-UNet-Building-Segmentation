import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/predict.css";
import "./styles/prediction.css";
import App from "./App";
import "./styles/analytics.css";
import "./styles/history.css";
import "./index.css";
import "./styles/global.css";
import "./styles/about.css";
import "./styles/sidebar.css";
import "./styles/navbar.css";
import "./styles/layout.css";
import "./styles/dashboard.css";
import "./styles/hero.css";
import "./styles/stats.css";
import "./styles/card.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);