
import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage || "id";

  const changeLanguage = (language) => {
    if (currentLanguage !== language) {
      i18n.changeLanguage(language);
    }
  };

  return (
    <div className="relative flex w-24 h-10 items-center rounded-full bg-zinc-800 p-1 border border-zinc-700">

      {/* Sliding Indicator */}
      <motion.div
        className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-emerald-400"
        initial={false}
        animate={{
          x: currentLanguage === "id" ? 0 : "100%",
        }}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 30,
        }}
      />

      {/* Indonesian Button */}
      <button
        type="button"
        onClick={() => changeLanguage("id")}
        aria-label="Change language to Indonesian"
        aria-pressed={currentLanguage === "id"}
        className={`relative z-10 w-12 py-2 text-sm font-semibold transition-colors duration-200 ${
          currentLanguage === "id"
            ? "text-zinc-950"
            : "text-zinc-400 hover:text-white"
        }`}
      >
        ID
      </button>

      {/* English Button */}
      <button
        type="button"
        onClick={() => changeLanguage("en")}
        aria-label="Change language to English"
        aria-pressed={currentLanguage === "en"}
        className={`relative z-10 w-12 py-2 text-sm font-semibold transition-colors duration-200 ${
          currentLanguage === "en"
            ? "text-zinc-950"
            : "text-zinc-400 hover:text-white"
        }`}
      >
        EN
      </button>

    </div>
  );
};

export default LanguageSwitcher;
