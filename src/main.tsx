import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import i18n from "./i18n/config";

// Initialiser l'attribut lang de la balise html avec la langue détectée
// La langue sera détectée automatiquement par i18next-browser-languagedetector
document.documentElement.lang = i18n.language || 'fr';

createRoot(document.getElementById("root")!).render(<App />);
