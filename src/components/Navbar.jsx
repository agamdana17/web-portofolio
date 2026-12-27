
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";

const navLinks = [
  { key: "home", href: "#home" },
  { key: "skills", href: "#skills" },
  { key: "work", href: "#work" },
  { key: "services", href: "#services" },
];


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();


  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div
      className="fixed top-4 sm:top-6 left-0 w-full z-40
      flex justify-center px-4"
    >
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-zinc-900/90 backdrop-blur-md
        px-4 sm:px-8 py-3 sm:py-4 rounded-full
        flex items-center justify-between gap-3 sm:gap-10
        shadow-2xl shadow-black/50
        w-full sm:w-auto max-w-7xl"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-lg sm:text-xl font-black
          tracking-widest text-white shrink-0"
        >
          agam <span className="text-emerald-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-sm font-semibold text-zinc-300
              hover:text-emerald-400 transition-colors
              duration-200 tracking-wide"
            >
              {t(link.key)}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-5 lg:px-7 py-2.5 lg:py-3
            rounded-full bg-emerald-400 text-black
            font-semibold text-sm hover:bg-emerald-300
            transition-colors shadow-lg shadow-emerald-400/20
            shrink-0"
          >
            {t("contact")}
          </motion.a>
        </div>

        {/* Mobile Actions */}
        <div className="md:hidden flex items-center gap-3">
          <LanguageSwitcher />

          {/* Hamburger Button */}
          <button
            type="button"
            onClick={toggleMenu}
            className="flex flex-col gap-1.5 p-2
            rounded-lg hover:bg-white/10
            transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            <span
              className={`block w-6 h-0.5 bg-white
              transition-all duration-300
              ${
                isOpen
                  ? "rotate-45 translate-y-2"
                  : ""
              }`}
            />

            <span
              className={`block w-6 h-0.5 bg-white
              transition-all duration-300
              ${isOpen ? "opacity-0" : "opacity-100"}`}
            />

            <span
              className={`block w-6 h-0.5 bg-white
              transition-all duration-300
              ${
                isOpen
                  ? "-rotate-45 -translate-y-2"
                  : ""
              }`}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="absolute top-19 sm:top-21
          left-4 right-4 bg-zinc-900/95
          backdrop-blur-md rounded-2xl p-6
          shadow-2xl shadow-black/50 md:hidden"
        >
          <div className="flex flex-col gap-4 items-center">

            {/* Mobile Navigation Links */}
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={closeMenu}
                className="text-base font-semibold
                text-zinc-300 hover:text-emerald-400
                transition-colors duration-200
                tracking-wide w-full text-center
                py-2 rounded-lg hover:bg-white/5"
              >
                {t(link.key)}
              </a>
            ))}

            {/* Contact Button */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              onClick={closeMenu}
              className="w-full px-7 py-3
              rounded-full bg-emerald-400 text-black
              font-semibold text-sm text-center
              hover:bg-emerald-300 transition-colors
              shadow-lg shadow-emerald-400/20 mt-2"
            >
              {t("contact")}
            </motion.a>

          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;

