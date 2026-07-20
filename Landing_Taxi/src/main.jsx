import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

document.documentElement.lang =
  "es-NI";

document.documentElement.setAttribute(
  "translate",
  "no"
);

document.body.setAttribute(
  "translate",
  "no"
);

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);