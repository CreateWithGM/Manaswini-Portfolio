import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaBrain,
  FaBriefcase,
  FaChartLine,
  FaCloud,
  FaLeaf,
  FaRobot,
} from "react-icons/fa";
import { experiences } from "../data/portfolioData";
import { SectionTitle } from "./About";
import { useTheme } from "../context/ThemeContext";

const iconMap = {
  brain: FaBrain,
  chart: FaChartLine,
  cloud: FaCloud,
  robot: FaRobot,
  leaf: FaLeaf,
  briefcase: FaBriefcase,
};

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { theme } = useTheme();

  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionTitle subtitle="My Journey" title="Experience" />

        <div ref={ref} className="relative mt-16">
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#7F5AF0] via-[#00F5FF] to-[#9D4EDD] sm:-translate-x-1/2" />

          {experiences.map((exp, i) => {
            const Icon = iconMap[exp.icon] || FaBrain;
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={exp.id}
                data-aos={isLeft ? "fade-right" : "fade-left"}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className={`relative flex items-center mb-12 ${
                  isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                } flex-row`}
              >
                <div className="hidden sm:block sm:w-1/2" />

                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="absolute left-6 sm:left-1/2 -translate-x-1/2 z-10 w-12 h-12 rounded-full bg-[#070B1A] border-2 border-[#00F5FF] flex items-center justify-center shadow-lg shadow-[#00F5FF]/30"
                >
                  <Icon className="text-[#7F5AF0]" />
                </motion.div>

                <div
                  className={`ml-20 sm:ml-0 sm:w-1/2 ${
                    isLeft ? "sm:pr-12 sm:text-right" : "sm:pl-12"
                  }`}
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="glass neon-border rounded-2xl p-6 group"
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-[family-name:var(--font-mono)] text-[#9D4EDD] tracking-wider">
                        {exp.period}
                      </span>
                      {exp.location && (
                        <span className="text-xs text-slate-500">• {exp.location}</span>
                      )}
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#00F5FF] mt-1">
                      {exp.title}
                    </h3>
                    <p className="font-semibold text-[#7F5AF0] mb-3">
                      {exp.company}
                    </p>
                    <p
                      className={`text-sm leading-relaxed ${
                        theme === "dark" ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {exp.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
