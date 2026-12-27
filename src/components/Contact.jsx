/** @format */
import { useTranslation } from "react-i18next";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaDiscord, FaMapMarkedAlt, FaPhone } from "react-icons/fa";

const Contact = () => {
  const ref = useRef(null);
  const { t } = useTranslation();
  const isInView = useInView(ref, {
    once: false,
    amount: 0.2,
  });

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });

  // Status State
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  // Contact Information
  const contactInfo = [
    {
      icon: FaDiscord,
      label: "Discord",
      value: "agamdana17",
      link: "https://discord.com/users/1209514377300934689",
    },
    {
      icon: FaPhone,
      label: "contactSection.contact.phone",
      value: "+62 812-3244-8985",
      link: "tel:+6281232448985",
    },
    {
      icon: FaMapMarkedAlt,
      label: "contactSection.contact.location",
      value: "Indonesia",
      link: "https://www.google.com/maps/search/?api=1&query=Indonesia",
    },
  ];

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear previous error when user edits
    if (status.type === "error") {
      setStatus({
        type: "",
        message: "",
      });
    }
  };

  // Handle Form Submit

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    // Honeypot Spam Protection
    if (formData.website) {
      return;
    }

    // Name Validation
    if (name.length < 3 || name.length > 50) {
      setStatus({
        type: "error",
        message: t("contactSection.email.validation.name"),
      });
      return;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email) || email.length > 100) {
      setStatus({
        type: "error",
        message: t("contactSection.email.validation.email"),
      });
      return;
    }

    // Message Validation
    if (message.length < 10 || message.length > 1000) {
      setStatus({
        type: "error",
        message: t("contactSection.email.validation.message"),
      });
      return;
    }

    setIsLoading(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      const response = await fetch("https://formspree.io/f/xkjbzoaw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _gotcha: formData.website,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus({
          type: "success",
          message: t("contactSection.email.success"),
        });

        // Reset Form
        setFormData({
          name: "",
          email: "",
          message: "",
          website: "",
        });
      } else {
        console.error("Formspree error:", result);

        setStatus({
          type: "error",
          message:
            response.status === 429
              ? t("contactSection.email.errors.tooManyRequests")
              : t("contactSection.email.errors.sendFailed"),
        });
      }
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "error",
        message: t("contactSection.email.errors.network"),
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Framer Motion Variants
  const containerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemsVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100,
      },
    },
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="min-h-screen bg-zinc-950 text-white py-16 px-6 font-poppins scroll-m-16 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-emerald-400/25 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute bottom-1/3 right-0 w-96 h-80 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-emerald-400 font-semibold text-sm tracking-[0.3em] uppercase mb-2">
            {t("contactSection.let'sconnect")}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl font-semibold">
            {t("contactSection.heading")}{" "}
            <span className="bg-linear-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">
              {t("contactSection.highlight")}
            </span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-24 h-1 bg-emerald-400 mx-auto mt-4 rounded-full"
          />
        </motion.div>

        {/* Contact Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Contact Information */}
          <motion.div variants={itemsVariants} className="space-y-5">
            <h3 className="text-xl font-semibold mb-6">
              {t("contactSection.contactinfo")}
            </h3>

            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              210.313;
              return (
                <motion.a
                  key={index}
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemsVariants}
                  whileHover={{
                    x: 8,
                    transition: {
                      type: "spring",
                      stiffness: 300,
                    },
                  }}
                  className="flex items-center gap-4 p-4 bg-zinc-800/30 backdrop-blur-sm rounded-2xl border border-zinc-700/30 hover:border-emerald-400/50 transition-all duration-300 group">
                  <div className="p-3 bg-emerald-400/10 rounded-xl group-hover:bg-emerald-400/20 duration-300">
                    <Icon className="w-5 text-emerald-400" />
                  </div>

                  <div>
                    <p className="text-zinc-500 text-xs">{t(info.label)}</p>

                    <p className="text-white text-sm font-medium group-hover:text-emerald-400 transition-colors duration-300">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={itemsVariants}
            className="bg-zinc-800/30 backdrop-blur-sm border border-zinc-700/30 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-semibold mb-6">
              {t("contactSection.email.smam")}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>

                <input
                  type="text"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex="-1"
                  autoComplete="off"
                />
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-zinc-300 mb-2">
                  {t("contactSection.email.yourname")}
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t("contactSection.email.enteryourname")}
                  required
                  minLength={3}
                  maxLength={50}
                  autoComplete="name"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-emerald-400 transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-zinc-300 mb-2">
                  {t("contactSection.email.youremail")}
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t("contactSection.email.enteryouremail")}
                  required
                  maxLength={100}
                  autoComplete="email"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-emerald-400 transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-zinc-300 mb-2">
                  {t("contactSection.email.yourmessage")}
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t("contactSection.email.dyp")}
                  rows={5}
                  required
                  minLength={10}
                  maxLength={1000}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-emerald-400 transition-colors resize-none"
                />
              </div>

              {status.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`p-3 rounded-xl text-sm ${
                    status.type === "success"
                      ? "bg-blue-500/20 text-blue-400 border-blue-500/30"
                      : "bg-red-500/20 text-red-400 border-red-500/30"
                  }`}>
                  {status.message}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                aria-busy={isLoading}
                className="w-full bg-emerald-400 hover:bg-emerald-500 text-zinc-950 font-semibold py-3 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading
                  ? t("contactSection.email.sending")
                  : t("contactSection.email.sendmessage")}
              </button>

              <p className="text-xs text-zinc-500 text-center">
                {t("contactSection.email.info")}
              </p>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
