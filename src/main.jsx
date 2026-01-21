import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AppLayout from "./layouts/AppLayout/AppLayout";
import "./assets/variables.css";
import "./assets/global.css";
import "./assets/normalize.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <AppLayout />
    </StrictMode>,
);
