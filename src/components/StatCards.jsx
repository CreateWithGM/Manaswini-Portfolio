import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { stats } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";

function Counter({ value, suffix = "", decimals = 0, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = eased * end;
      setCount(start);

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [inView, value]);

  const display =
    decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toString();

  return (
    <span className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold gradient-text">
      {display}
      {suffix}
    </span>
  );
}

export default function StatCards() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();

  return (
    <section className="relative py-12 px-4 sm:px-6">
      <div ref={ref} className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass neon-border rounded-2xl p-6 text-center group cursor-default"
          >
            <Counter
              value={stat.value}
              suffix={stat.suffix}
              decimals={stat.decimals || 0}
              inView={inView}
            />
            <p
              className={`mt-2 text-sm font-medium tracking-wide uppercase ${
                theme === "dark" ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {stat.label}
            </p>
            <div className="mt-3 h-0.5 w-0 group-hover:w-full mx-auto bg-gradient-to-r from-[#7F5AF0] to-[#00F5FF] transition-all duration-500 rounded-full" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
