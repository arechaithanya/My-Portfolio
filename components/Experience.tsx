"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experience = [
  {
    company: "JP Morgan Chase & Co.",
    role: "Software Engineering Virtual Experience",
    type: "Forage Program",
    location: "Hyderabad, India",
    period: "01/2026",
    bullets: [
      "Processed and visualized stock price data using a financial data interface",
      "Modified application code to improve data display and functionality",
      "Used Git for repository cloning and version control during development tasks",
      "Applied C++ and data structures for algorithmic problem solving",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(0,255,135,0.03) 0%, transparent 60%)",
        }}
      />

      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs text-[var(--accent)] tracking-[0.4em] uppercase mb-12"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        02 / Experience
      </motion.p>

      {experience.map((exp, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="glass glass-hover rounded-2xl p-8 md:p-10 grid md:grid-cols-3 gap-8"
        >
          {/* Left */}
          <div>
            <p
              className="font-display text-xl text-[var(--text)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {exp.company}
            </p>
            <p
              className="font-mono text-[10px] text-[var(--accent)] tracking-widest uppercase mt-1"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {exp.type}
            </p>
            <p className="font-body text-xs text-[var(--muted)] mt-4">
              {exp.location}
            </p>
            <p className="font-body text-xs text-[var(--muted)]">{exp.period}</p>
          </div>

          {/* Right */}
          <div className="md:col-span-2">
            <p
              className="font-body text-base font-medium text-[var(--text)] mb-4"
            >
              {exp.role}
            </p>
            <ul className="flex flex-col gap-3">
              {exp.bullets.map((b, j) => (
                <li key={j} className="font-body text-sm text-[var(--muted)] flex items-start gap-3">
                  <span className="text-[var(--accent)] mt-0.5 shrink-0">›</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </section>
  );
}
