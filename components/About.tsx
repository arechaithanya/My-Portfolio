"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "8.3", label: "CGPA", sub: "Until 2nd yr 1st sem" },
  { value: "4+", label: "Projects", sub: "Shipped & deployed" },
  { value: "2028", label: "Expected", sub: "B.Tech CSE graduation" },
  { value: "1st", label: "Rank", sub: "HackerRank Problem Solving" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative py-32 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section label */}
      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs text-[var(--accent)] tracking-[0.4em] uppercase mb-12"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        01 / About
      </motion.p>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left — big text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            className="font-display text-5xl md:text-6xl lg:text-7xl text-[var(--text)] leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Computer Science
            <br />
            meets{" "}
            <em className="text-[var(--accent)]">craft.</em>
          </h2>

          <p className="font-body text-[var(--muted)] mt-6 leading-relaxed text-base max-w-md">
            Computer Science student at GRIET, Hyderabad with a strong focus on
            software engineering — specializing in C++ programming and
            algorithmic problem solving. I apply data structures and algorithms
            to build efficient, elegant software solutions.
          </p>

          <p className="font-body text-[var(--muted)] mt-4 leading-relaxed text-base max-w-md">
            Currently exploring AI/ML fundamentals and how machine learning
            models analyze data and make predictions — independently, alongside
            my B.Tech coursework.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            {[
              { label: "GitHub", href: "https://github.com/arechaithanya" },
              { label: "LinkedIn", href: "https://linkedin.com/in/chaithanyareddy06" },
              { label: "LeetCode", href: "https://leetcode.com/u/ChayTrains/" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs px-4 py-2 glass glass-hover rounded-full text-[var(--muted)] hover:text-[var(--accent)] transition-all tracking-widest uppercase"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right — stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="glass glass-hover rounded-2xl p-6"
            >
              <p
                className="font-display text-4xl text-[var(--accent)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stat.value}
              </p>
              <p className="font-body text-sm text-[var(--text)] mt-1 font-medium">
                {stat.label}
              </p>
              <p className="font-body text-xs text-[var(--muted)] mt-1">
                {stat.sub}
              </p>
            </motion.div>
          ))}

          {/* Cert badges */}
          <div className="col-span-2 glass rounded-2xl p-6">
            <p
              className="font-mono text-[10px] text-[var(--accent)] tracking-widest uppercase mb-3"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Certifications
            </p>
            <div className="flex flex-col gap-2">
              {[
                "JP Morgan Chase — Software Eng. Virtual Experience",
                "HackerRank — Problem Solving (Advanced)",
              ].map((cert, i) => (
                <p key={i} className="font-body text-xs text-[var(--muted)] flex items-center gap-2">
                  <span className="text-[var(--accent)]">✓</span> {cert}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
