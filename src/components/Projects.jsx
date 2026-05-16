import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { projects } from "../data/portfolioData";
import { SectionTitle } from "./About";
import { useTheme } from "../context/ThemeContext";

function ProjectCard({ project, index, inView }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -12, y: x * 12 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      data-aos="flip-up"
      data-aos-delay={index * 100}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease-out",
      }}
      className="group relative glass neon-border rounded-3xl overflow-hidden cursor-pointer"
    >
      <div
        className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
      >
        <div className="absolute inset-0 bg-black/30" />
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-[family-name:var(--font-display)] text-3xl font-black text-white/90 tracking-wider">
            {project.title.split(" ")[0]}
          </span>
        </div>
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-[#070B1A] to-transparent opacity-60"
          initial={{ opacity: 0.6 }}
          whileHover={{ opacity: 0.3 }}
        />
      </div>

      <div className="p-6">
        <p className="text-xs font-[family-name:var(--font-mono)] text-[#9D4EDD] uppercase tracking-wider mb-1">
          {project.subtitle}
        </p>
        <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#00F5FF] mb-3">
          {project.title}
        </h3>
        <p
          className={`text-sm leading-relaxed mb-4 ${
            theme === "dark" ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {project.description}
        </p>

        <motion.div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 text-xs rounded-full bg-[#7F5AF0]/20 border border-[#7F5AF0]/30 text-[#00F5FF]"
            >
              {t}
            </span>
          ))}
        </motion.div>

        <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="flex items-center gap-2 text-sm text-[#00F5FF] hover:text-white transition-colors">
            <FaGithub /> Code
          </button>
          <button className="flex items-center gap-2 text-sm text-[#7F5AF0] hover:text-white transition-colors">
            <FaExternalLinkAlt /> Demo
          </button>
        </div>
      </div>

      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-[#00F5FF]/30 shadow-[0_0_40px_rgba(0,245,255,0.15)]" />
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="My Work" title="Projects" />

        <div
          ref={ref}
          className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              inView={inView}
            />
          ))}
        </div>
        </div>
    </section>
  );
}
