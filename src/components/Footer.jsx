/** @format */

import { motion } from "framer-motion";
import { FaDiscord, FaGithub, FaHeart, FaLinkedin } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();

  const socialLinks = [
    { icon: FaGithub, link: "https://github.com/agamdana17", label: "Github" },
    { icon: FaLinkedin, link: "https://www.linkedin.com/in/agam-dana-543650261", label: "LinkedIn" },
    { icon: FaDiscord, link: "https://discord.com/users/1209514377300934689", label: "Discord" },
  ];
  const navLinks = [
    { name: "home", href: "#home" },
    { name: "skills", href: "#skills" },
    { name: "work", href: "#work" },
    { name: "services", href: "#services" },
  ];

  return (
    <footer
      className="bg-zinc-900/50 border-t justify-center border-zinc-800/50
    text-white py-8 px-6 font-poppins">
      <div className="max-w-8xl ">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left">
            <h3 className="text-xl font-bold">
              <span className="text-emerald-400">Agam Dana</span>
            </h3>
            <p className="text-zinc-500 text-sm mt-1">Creative Web Developer</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className=" flex flex-wrap justify-center gap-4 md:gap-6 ">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-zinc-400 hover:text-emerald-400
              text-sm transition-color duration-300 hover:scale-105 transform">
                {t(link.name)}
              </a>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className=" flex justify-center md:justify-end gap-3">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="p-2.5 bg-zinc-800/50 rounded-full 
                border border-zinc-700/30 hover:border-emerald-400/50
                hover:bg-emerald-400/10 transition-all duration-300
                text-zinc-400 hover:text-emerald-400"
                  aria-label={social.label}>
                  <Icon className="w-4 h-4" />
                </motion.a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 pt-6 border-t border-zinc-800/50 text-center">
            <p className="text-zinc-500 text-xs flex items-center
            justify-center gap-1 flex-wrap">
              {currentYear} Agam Dana. All rights reserved.
              <span className="flex items-center gap-1">
                {t("footer.madewith")} <FaHeart className="text-red-500
                w-3 h-3 mx-0.5 animate-pulse"/>
                {t("footer.usingreacttailwind")}
              </span>

            </p>
          </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
