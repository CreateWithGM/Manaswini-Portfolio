import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { about, personalInfo } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { theme } = useTheme();

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Who I Am" title="About Me" />

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center mt-16">
          <motion.div
            data-aos="fade-right"
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <motion.div
              className="glass neon-border rounded-3xl p-8 relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#7F5AF0]/20 blur-3xl"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 5 }}
              />
              <div className="relative z-10">
                <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#7F5AF0] to-[#00F5FF] flex items-center justify-center text-5xl font-black font-[family-name:var(--font-display)] text-white shadow-lg shadow-[#7F5AF0]/40">
                  MG
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-center gradient-text mb-2">
                  {personalInfo.fullName}
                </h3>
                <p
                  className={`text-center text-sm ${
                    theme === "dark" ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {personalInfo.portfolioRole}
                </p>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-4 -left-4 glass neon-border rounded-xl px-4 py-3 flex items-center gap-3"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <FaGraduationCap className="text-[#00F5FF] text-xl" />
              <div>
                <p className="text-xs text-[#9D4EDD] font-[family-name:var(--font-mono)]">
                  CGPA
                </p>
                <p className="font-bold text-[#00F5FF] text-lg">8.5</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            data-aos="fade-left"
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass neon-border rounded-3xl p-8">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#00F5FF] mb-4 flex items-center gap-2">
                <FaGraduationCap />
                Education
              </h3>
              {about.education.map((edu, idx) => (
                <div key={edu.degree} className={idx > 0 ? "mt-6 pt-6 border-t border-[#7F5AF0]/20" : ""}>
                  <p className="font-semibold text-lg mb-1">{edu.degree}</p>
                  <p className="text-[#00F5FF] text-sm mb-1">{edu.field}</p>
                  <p
                    className={`mb-2 ${
                      theme === "dark" ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {edu.institution}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className="text-xs font-[family-name:var(--font-mono)] text-[#9D4EDD]">
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#7F5AF0]/20 border border-[#7F5AF0]/40 text-[#00F5FF] text-xs font-bold">
                      {edu.grade}
                    </span>
                  </div>
                </div>
              ))}

              <div className="mt-8 space-y-4">
                {about.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className={`leading-relaxed text-lg ${
                      theme === "dark" ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center" data-aos="fade-up">
      <p className="font-[family-name:var(--font-mono)] text-[#9D4EDD] text-sm tracking-[0.3em] uppercase mb-2">
        {subtitle}
      </p>
      <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold gradient-text neon-text">
        {title}
      </h2>
      <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-[#00F5FF] to-transparent rounded-full" />
    </div>
  );
}
