/** @format */

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import hero from "../assets/hero.png";
import { useTranslation } from "react-i18next";
const words = ["React Developer", "UI/UX Designer", "Network Engineer"];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    let timeout;
    const currentWord = words[index];

    if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % words.length);
        }
      }, 80);
    } else {
      timeout = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length + 1));
        if (displayedText.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }, 120);
    }
    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, index]);

  return (
    <section
      id="home"
      className="lg:min-h-screen text-white flex items-center 
    justify-center relative overflow-hidden pt-32
    lg:pt-28 pb-28 sm:pb-16 px-4 sm:px-6 font-poppins">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 
        -translate-y-1/2 w-50 h-50 sm:w-75 md:w-100 md:h-100
        lg:w-125 lg:h-125 rounded-full bg-emerald-400/10 blur-3xl
        pointer-events-none"></div>

      <div
        className="max-w-6xl mx-auto w-full items-center grid grid-cols-1
        lg:grid-cols-12 gap-8 md:gap-12 z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 flex justify-center items-center
            order-1 lg:order-0">
          <div
            className="relative w-64 sm:w-72 h-80 sm:h-96 flex
                items-center justify-center my-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: -10 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="absolute rounded-2xl shadow-xl"
              style={{
                width: "100%",
                height: "100%",
                backgorund: "linear-linear(145deg, #fef9c3, #fde047)",
                transform: "translateX(-28px) translateY(18px) rotate(-10deg)",
                zIndex: 1,
                border: "3px solid rgba(16, 185, 129, 0.5)",
                boxShadow: "0 20px 60px rgba(16, 185, 129, 0.2)",
              }}></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: -5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute rounded-2xl shadow-xl"
              style={{
                width: "100%",
                height: "100%",
                backgorund: "linear-linear(145deg, #facc15, #eab308)",
                transform: "translateX(-14px) translateY(9px) rotate(-5deg)",
                zIndex: 2,
                border: "3px solid rgba(16, 185, 129, 0.6)",
                boxShadow: "0 20px 60px rgba(16, 185, 129, 0.3)",
              }}></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute rounded-2xl shadow-2xl bg-linear-to-br 
          from-emerald-400 to-emerald-500 overflow-hidden flex
          items-end justify-center"
              style={{
                width: "100%",
                height: "100%",
                zIndex: 3,
                border: "3px solid rgba(16, 185, 129, 0.8)",
                boxShadow: "0 20px 60px rgba(16, 185, 129, 0.4)",
              }}>
              <motion.img
                src={hero}
                alt="Hero"
                className="w-full object-top object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.4 }}></motion.img>
              <div
                className="absolute inset-0 bg-liniear-to-t 
                      from-emerald-400/20 via-transparent to-transparent
                      pointer-events-none"></div>
            </motion.div>
          </div>
        </motion.div>
        <div
          className="lg:col-span-7 flex flex-col items-centerlg:items-center
                    lg:items-start lg:text-left order-2 lg:order-0">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-zinc-300 text-sm sm:text-base
                      lg:text-lg font-medium mb-1 sm:mb-2 tracking-wide">
            {t("heroSection.Hi! I'm")}{" "}
            <span
              className="text-emerald-400 
                        font-bold">
              Agam Dana
            </span>
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl lg:text-6xl font-bold
                      tracking-tight my-2 sm:my-3">
            <div>Web Developer &</div>
            <div
              className="inline-flex items-center
            min-h-[1.2rem] relative justify-center
            lg:justify-start ">
              <span
                className="text-emerald-400 
              font-poppins font-medium
              text-3xl lg:text-5xl xl:text=6xl">
                {displayedText}
              </span>
              <span
                className="w-1 h-6 sm:h-8 md:h-10
              lg:h-12 bg-emerald-400 ml-1 sm:ml-2
              inline-block animate-pulse"></span>
            </div>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-zinc-400 text-lg max-w-xl font-light
          font-poppins leading-relaxed my-2 sm:my-4 px-2
          sm:px-0">
            {t("heroSection.experience")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-3 sm:gap-4 mt-1
            sm:mt-2 justify-center lg:justify-start">
            <a
              href="#contact"
              className="px-8 py-3.5 bg-emerald-400 
              text-zinc-950 font-bold rounded-full hover:scale-105
              font-poppins text-xs sm:text-sm">
              {t("contact")}
            </a>

            <a
              href="#work"
              className="px-8 py-3.5 border-2 border-emerald-400/80 
              text-emerald-400 font-semibold transition-all
              duration-300 rounded-full hover:scale-105
              font-poppins text-xs sm:text-sm">
              {t("heroSection.mywork")}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
