import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer
      className={`relative py-8 px-4 border-t ${
        theme === "dark"
          ? "border-[#7F5AF0]/20 bg-[#070B1A]/80"
          : "border-[#7F5AF0]/10 bg-white/50"
      }`}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <motion.p
          className="font-[family-name:var(--font-display)] text-sm gradient-text font-bold tracking-wider"
          whileHover={{ scale: 1.05 }}
        >
          MANASWINI
        </motion.p>
        <p
          className={`text-sm ${
            theme === "dark" ? "text-slate-500" : "text-slate-400"
          }`}
        >
          © {year} Golla Manaswini. Built with React & Tailwind CSS.
        </p>
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#9D4EDD]">
          AI/ML Engineer • Data Analytics • Full Stack Developer
        </p>
      </div>
    </footer>
  );
}
