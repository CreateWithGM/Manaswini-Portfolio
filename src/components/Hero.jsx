import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiDownload, HiMail } from "react-icons/hi";
import { FaRocket } from "react-icons/fa";
import {
  heroSubtitles,
  typingRoles,
  heroDescription,
  personalInfo,
  resumeUrl,
} from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";

function TypingEffect() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = typingRoles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(current.slice(0, displayText.length + 1));
          if (displayText.length === current.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setDisplayText(current.slice(0, displayText.length - 1));
          if (displayText.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % typingRoles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <span className="text-[#00F5FF] font-[family-name:var(--font-mono)]">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export default function Hero() {
  const { theme } = useTheme();

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6"
    >
      <div className="absolute inset-0 grid-bg opacity-60" />
      <motion.div
        className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-[120px] bg-[#7F5AF0]/20"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] bg-[#00F5FF]/15"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`font-[family-name:var(--font-mono)] text-sm tracking-[0.3em] uppercase mb-4 ${
            theme === "dark" ? "text-[#9D4EDD]" : "text-[#7F5AF0]"
          }`}
        >
          {personalInfo.fullName}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-[family-name:var(--font-display)] text-6xl sm:text-8xl md:text-9xl font-black tracking-widest neon-text gradient-text mb-6"
        >
          MANASWINI
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-6"
        >
          {heroSubtitles.map((sub, i) => (
            <span
              key={sub}
              className={`px-4 py-1.5 rounded-full text-sm font-medium glass neon-border ${
                i === 0 ? "border-[#00F5FF]/50 text-[#00F5FF]" : ""
              }`}
            >
              {sub}
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className={`max-w-2xl mx-auto text-lg leading-relaxed mb-4 ${
            theme === "dark" ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {heroDescription}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex flex-wrap justify-center gap-2 mb-4"
        >
          <span className="px-3 py-1 rounded-full text-xs glass neon-border text-[#9D4EDD]">
            📍 {personalInfo.location}
          </span>
          {personalInfo.openTo.map((role) => (
            <span
              key={role}
              className="px-3 py-1 rounded-full text-xs glass neon-border text-slate-400"
            >
              Open to: {role}
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-xl mb-10 h-8"
        >
          <TypingEffect />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <NeonButton onClick={() => scrollTo("projects")} primary>
            <FaRocket className="inline mr-2" />
            View Projects
          </NeonButton>
          <NeonButton
            onClick={() => window.open(resumeUrl, "_blank")}
          >
            <HiDownload className="inline mr-2" />
            Download Resume
          </NeonButton>
          <NeonButton onClick={() => scrollTo("contact")}>
            <HiMail className="inline mr-2" />
            Contact Me
          </NeonButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 mx-auto rounded-full border-2 border-[#7F5AF0]/50 flex justify-center pt-2"
          >
            <motion.div className="w-1.5 h-3 rounded-full bg-[#00F5FF]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function NeonButton({ children, onClick, primary = false }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 245, 255, 0.4)" }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`px-6 py-3 rounded-xl font-semibold tracking-wide transition-all duration-300 ${
        primary
          ? "bg-gradient-to-r from-[#7F5AF0] to-[#9D4EDD] text-white shadow-lg shadow-[#7F5AF0]/30"
          : "glass neon-border text-[#00F5FF] hover:border-[#00F5FF]/60"
      }`}
    >
      {children}
    </motion.button>
  );
}
