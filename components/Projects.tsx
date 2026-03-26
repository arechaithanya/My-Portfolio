"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    number: "01",
    title: "Communi",
    subtitle: "Inter-University Ride Sharing Platform",
    description:
      "A platform connecting students across universities for shared commutes — reducing cost, carbon footprint, and travel friction for the student community.",
    tags: ["Platform", "Web", "Community"],
    accent: "#00ff87",
  },
  {
    number: "02",
    title: "Smart Parking",
    subtitle: "Real-time Availability System",
    description:
      "IoT-integrated system that provides real-time visibility into parking slot availability, reducing search time and congestion in campus/urban settings.",
    tags: ["IoT", "Real-time", "Systems"],
    accent: "#00d4ff",
  },
  {
    number: "03",
    title: "Live Code Compiler",
    subtitle: "In-browser Analyzer",
    description:
      "A browser-based code compilation and analysis environment with live feedback, error detection, and runtime analysis — built for developers and students.",
    tags: ["DevTools", "Compiler", "Analysis"],
    accent: "#ff6b6b",
  },
  {
    number: "04",
    title: "Data Logger",
    subtitle: "Timestamp-based Logger",
    description:
      "Precision timestamp-based logging system for capturing, storing and querying sequential data events — designed for reliability and query performance.",
    tags: ["Systems", "Data", "C++"],
    accent: "#ffd166",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs text-[var(--accent)] tracking-[0.4em] uppercase mb-4"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        03 / Work
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-5xl md:text-6xl text-[var(--text)] mb-16"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Selected Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.1 + i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="glass glass-hover group rounded-2xl p-8 cursor-default relative overflow-hidden"
            style={
              {
                "--card-accent": p.accent,
              } as React.CSSProperties
            }
          >
            {/* Glow on hover */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
              style={{
                background: `radial-gradient(ellipse at 0% 0%, ${p.accent}10 0%, transparent 60%)`,
              }}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <span
                  className="font-mono text-[10px] tracking-widest text-[var(--muted)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {p.number}
                </span>
                <span
                  className="text-[var(--muted)] group-hover:text-[var(--text)] transition-colors text-xl"
                >
                  ↗
                </span>
              </div>

              <h3
                className="font-display text-3xl text-[var(--text)] mb-1"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {p.title}
              </h3>
              <p
                className="font-mono text-xs tracking-wider mb-4"
                style={{ color: p.accent, fontFamily: "var(--font-mono)" }}
              >
                {p.subtitle}
              </p>
              <p className="font-body text-sm text-[var(--muted)] leading-relaxed">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {p.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="font-mono text-[10px] px-3 py-1 rounded-full tracking-widest uppercase"
                    style={{
                      background: `${p.accent}15`,
                      color: p.accent,
                      fontFamily: "var(--font-mono)",
                      border: `1px solid ${p.accent}30`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
