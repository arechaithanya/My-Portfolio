"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const links = [
  {
    label: "Email",
    value: "arechaithanya06@gmail.com",
    href: "mailto:arechaithanya06@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "/in/chaithanyareddy06",
    href: "https://linkedin.com/in/chaithanyareddy06",
  },
  {
    label: "GitHub",
    value: "github.com/arechaithanya",
    href: "https://github.com/arechaithanya",
  },
  {
    label: "LeetCode",
    value: "u/ChayTrains",
    href: "https://leetcode.com/u/ChayTrains/",
  },
  {
    label: "Phone",
    value: "+91 7893965948",
    href: "tel:+917893965948",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 px-6 md:px-12 max-w-7xl mx-auto"
    >
      {/* Big ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, rgba(0,255,135,0.05) 0%, transparent 60%)",
        }}
      />

      <motion.p
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs text-[var(--accent)] tracking-[0.4em] uppercase mb-4"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        05 / Contact
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16"
      >
        <h2
          className="font-display text-6xl md:text-8xl lg:text-9xl text-[var(--text)] leading-none"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Let&apos;s
          <br />
          <span className="text-[var(--accent)] glow">talk.</span>
        </h2>
        <p className="font-body text-base text-[var(--muted)] mt-6 max-w-md leading-relaxed">
          Open to internships, projects, collaborations, and interesting conversations. 
          Based in Hyderabad — available remotely worldwide.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {links.map((link, i) => (
          <motion.a
            key={i}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
            className="glass glass-hover group rounded-2xl p-6 flex flex-col gap-1"
          >
            <p
              className="font-mono text-[10px] text-[var(--muted)] tracking-widest uppercase"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {link.label}
            </p>
            <p className="font-body text-sm text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
              {link.value}
            </p>
            <span className="font-mono text-xs text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors mt-1" style={{ fontFamily: "var(--font-mono)" }}>
              ↗
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
