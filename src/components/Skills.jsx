import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "../data/portfolioData";
import { SectionTitle } from "./About";
import { useTheme } from "../context/ThemeContext";

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6">
      <motion.div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Tech Stack" title="Skills" />

        <div
          ref={ref}
          className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              data-aos="zoom-in"
              data-aos-delay={i * 50}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              whileHover={{ y: -10, rotateY: 5 }}
              className="glass neon-border rounded-2xl p-5 text-center cursor-default group relative overflow-hidden"
              style={{
                boxShadow:
                  hoveredSkill === skill.name
                    ? `0 0 30px ${skill.color}40`
                    : undefined,
              }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at center, ${skill.color}15, transparent 70%)`,
                }}
              />
              <div
                className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center text-lg font-bold font-[family-name:var(--font-display)]"
                style={{
                  background: `${skill.color}20`,
                  color: skill.color,
                  border: `1px solid ${skill.color}40`,
                }}
              >
                {skill.name.slice(0, 2).toUpperCase()}
              </div>
              <p className="font-semibold text-sm mb-3">{skill.name}</p>

              <motion.div className="h-1.5 rounded-full bg-slate-700/50 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${skill.color}, #00F5FF)` }}
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ delay: 0.3 + i * 0.05, duration: 1, ease: "easeOut" }}
                />
              </motion.div>
              <p
                className={`mt-2 text-xs ${
                  theme === "dark" ? "text-slate-500" : "text-slate-400"
                }`}
              >
                {skill.level}%
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
