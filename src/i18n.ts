import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import fr from "../src/app/component/local/fr.json";
import en from "../src/app/component/local/en.json";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en }
    },
    lng: "fr", // langue par défaut
    fallbackLng: "en", // si la traduction n’existe pas
    interpolation: { escapeValue: false }
  });

export default i18n;
