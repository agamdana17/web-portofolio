
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import idTranslation from "./locales/id/translation.json";
import enTranslation from "./locales/en/translation.json";

// Mengambil bahasa yang terakhir dipilih
const savedLanguage = localStorage.getItem("language") || "id";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      id: {
        translation: idTranslation,
      },
      en: {
        translation: enTranslation,
      },
    },

    lng: savedLanguage,
    fallbackLng: "id",

    interpolation: {
      escapeValue: false,
    },
  });

// Menyimpan pilihan bahasa pengguna
i18n.on("languageChanged", (language) => {
  localStorage.setItem("language", language);
});

export default i18n;
