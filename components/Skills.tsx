"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    category: "Languages",
    skills: [
      { name: "C++", level: 90 },
      { name: "Python", level: 75 },
      { name: "TypeScript", level: 65 },
      { name: "JavaScript", level: 70 },
    ],
  },
  {
    category: "Concepts",
    skills: [
      { name: "Data Structures & Algorithms", level: 88 },
      { name: "Algorithmic Problem Solving", level: 85 },
      { name: "Object-Oriented Programming", level: 80 },
      { name: "Software Development", level: 72 },
    ],
  },
  {
    category: "Tools & Misc",
    skills: [
      { name: "Git & Version Control", level: 80 },
      { name: "Data Visualization", level: 65 },
      { name: "AI/ML Fundamentals", level: 55 },
      { name: "Team Collaboration", level: 85 },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(0,255,135,0.03) 0%, transparent 60%)",
        }}
      />

      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs text-[var(--accent)] tracking-[0.4em] uppercase mb-4"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        04 / Skills
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-5xl md:text-6xl text-[var(--text)] mb-16"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Technical Arsenal
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={gi}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: gi * 0.1 }}
            className="glass rounded-2xl p-6"
          >
            <p
              className="font-mono text-[10px] text-[var(--accent)] tracking-widest uppercase mb-5"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {group.category}
            </p>
            <div className="flex flex-col gap-4">
              {group.skills.map((skill, si) => (
                <div key={si}>
                  <div className="flex justify-between mb-1.5">
                    <span className="font-body text-xs text-[var(--text)]">
                      {skill.name}
                    </span>
                    <span
                      className="font-mono text-[10px] text-[var(--muted)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-px w-full bg-[var(--border)] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{
                        duration: 1,
                        delay: 0.3 + gi * 0.1 + si * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full bg-[var(--accent)] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Activity badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-8 glass rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
          <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase" style={{ fontFamily: "var(--font-mono)" }}>
            Active Member
          </p>
        </div>
        <p className="font-body text-sm text-[var(--muted)]">
          IEEE GRIET Student Branch — participating in tech events, workshops, and collaborative engineering initiatives.
        </p>
      </motion.div>
    </section>
  );
}
