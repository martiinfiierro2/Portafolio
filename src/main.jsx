import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { basename, language } from "./lib/language.js";
import { texts } from "./data/texts.js";

// Routes and in-page anchors restore their own scroll positions.
window.history.scrollRestoration = "manual";

// index.html está en español: en /en se ajustan el idioma del documento y la descripción.
document.documentElement.lang = language;
document.querySelector('meta[name="description"]')?.setAttribute("content", texts.site.description);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
