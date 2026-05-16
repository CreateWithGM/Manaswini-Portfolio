import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { HiMail, HiLocationMarker } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa";
import { contact } from "../data/portfolioData";
import { SectionTitle } from "./About";
import { useTheme } from "../context/ThemeContext";

const contactLinks = [
  { icon: HiMail, label: "Email", value: contact.email, href: `mailto:${contact.email}`, external: false },
  { icon: FaLinkedin, label: "LinkedIn", value: contact.linkedinDisplay, href: contact.linkedin, external: true },
  { icon: FaGithub, label: "GitHub", value: contact.githubDisplay, href: contact.github, external: true },
  { icon: HiLocationMarker, label: "Location", value: contact.location, href: null, external: false },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${contact.email}?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}`;
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle subtitle="Get In Touch" title="Contact" />

        <div ref={ref} className="mt-16 grid lg:grid-cols-2 gap-12">
          <motion.div
            data-aos="fade-right"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {contactLinks.map((link, i) => {
              const Wrapper = link.href ? motion.a : motion.div;
              return (
              <Wrapper
                key={link.label}
                href={link.href || undefined}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 10, boxShadow: "0 0 30px rgba(0, 245, 255, 0.2)" }}
                className="glass neon-border rounded-2xl p-5 flex items-center gap-4 group block"
              >
                <motion.div
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7F5AF0] to-[#00F5FF] flex items-center justify-center text-white"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <link.icon size={22} />
                </motion.div>
                <div>
                  <p className="text-xs font-[family-name:var(--font-mono)] text-[#9D4EDD] uppercase tracking-wider">
                    {link.label}
                  </p>
                  <p
                    className={`font-semibold group-hover:text-[#00F5FF] transition-colors ${
                      theme === "dark" ? "text-slate-200" : "text-slate-800"
                    }`}
                  >
                    {link.value}
                  </p>
                </div>
              </Wrapper>
            );
            })}
          </motion.div>

          <motion.form
            data-aos="fade-left"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass neon-border rounded-3xl p-8"
          >
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#00F5FF] mb-6">
              Send a Message
            </h3>
            {["name", "email", "message"].map((field) => (
              <div key={field} className="mb-4">
                <label
                  className={`block text-sm mb-2 capitalize ${
                    theme === "dark" ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {field}
                </label>
                {field === "message" ? (
                  <textarea
                    rows={4}
                    value={form[field]}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, [field]: e.target.value }))
                    }
                    className={`w-full px-4 py-3 rounded-xl border border-[#7F5AF0]/30 focus:border-[#00F5FF] focus:outline-none focus:ring-2 focus:ring-[#00F5FF]/20 transition-all resize-none ${
                      theme === "dark"
                        ? "bg-black/20 text-white"
                        : "bg-white/80 text-slate-800"
                    }`}
                    required
                  />
                ) : (
                  <input
                    type={field === "email" ? "email" : "text"}
                    value={form[field]}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, [field]: e.target.value }))
                    }
                    className={`w-full px-4 py-3 rounded-xl border border-[#7F5AF0]/30 focus:border-[#00F5FF] focus:outline-none focus:ring-2 focus:ring-[#00F5FF]/20 transition-all ${
                      theme === "dark"
                        ? "bg-black/20 text-white"
                        : "bg-white/80 text-slate-800"
                    }`}
                    required
                  />
                )}
              </div>
            ))}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(127, 90, 240, 0.5)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#7F5AF0] via-[#9D4EDD] to-[#00F5FF] font-semibold text-white flex items-center justify-center gap-2 animated-gradient"
            >
              <FaPaperPlane />
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
