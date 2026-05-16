import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaTrophy, FaUsers, FaHandshake, FaMicrochip } from "react-icons/fa";
import { achievements } from "../data/portfolioData";
import { SectionTitle } from "./About";
import { useTheme } from "../context/ThemeContext";

const icons = [FaMicrochip, FaTrophy, FaHandshake, FaUsers];

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();

  return (
    <section className="relative py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Highlights" title="Achievements & Leadership" />

        <motion.div
          ref={ref}
          className="mt-16 grid sm:grid-cols-2 gap-6"
        >
          {achievements.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={item}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 40px rgba(127, 90, 240, 0.3)",
                }}
                className="glass neon-border rounded-2xl p-6 flex items-start gap-4 group"
              >
                <div className="w-14 h-14 shrink-0 rounded-xl bg-gradient-to-br from-[#7F5AF0] to-[#00F5FF] flex items-center justify-center shadow-lg shadow-[#7F5AF0]/30 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-white text-xl" />
                </div>
                <div>
                  <p
                    className={`font-semibold text-lg leading-snug ${
                      theme === "dark" ? "text-slate-200" : "text-slate-800"
                    }`}
                  >
                    {item}
                  </p>
                  <motion.div
                    className="mt-3 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-[#7F5AF0] to-[#00F5FF] transition-all duration-500 rounded-full"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
