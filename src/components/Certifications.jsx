import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaCertificate } from "react-icons/fa";
import { certifications } from "../data/portfolioData";
import { SectionTitle } from "./About";
import { useTheme } from "../context/ThemeContext";

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();

  return (
    <section id="certifications" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Credentials" title="Certifications" />

        <div
          ref={ref}
          className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              data-aos="zoom-in"
              data-aos-delay={i * 80}
              initial={{ opacity: 0, rotateY: -30 }}
              animate={inView ? { opacity: 1, rotateY: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -12, rotateY: 5 }}
              className="glass neon-border rounded-2xl p-6 text-center group relative overflow-hidden"
              style={{ perspective: "1000px" }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#7F5AF0]/10 to-[#00F5FF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <FaCertificate className="text-4xl text-[#7F5AF0] mx-auto mb-4 group-hover:text-[#00F5FF] transition-colors duration-300" />
              <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#00F5FF] mb-2 leading-tight">
                {cert.title}
              </h3>
              <p
                className={`text-xs mb-2 ${
                  theme === "dark" ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {cert.issuer}
              </p>
              <span className="inline-block px-3 py-1 text-xs rounded-full bg-[#9D4EDD]/20 text-[#9D4EDD] font-[family-name:var(--font-mono)]">
                {cert.year || "Certified"}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
