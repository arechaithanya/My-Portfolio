"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const TOTAL_FRAMES = 89;

function getFrameUrl(index: number): string {
  // Pad index to 2 digits
  const padded = String(index).padStart(2, "0");
  return `/sequence/frame_${padded}_delay-0.067s.webp`;
}

function Overlay() {
  const { scrollYProgress } = useScroll();

  // Section 1: 0–20%
  const s1Opacity = useTransform(scrollYProgress, [0, 0.08, 0.18, 0.26], [1, 1, 1, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.26], [0, -60]);

  // Section 2: 25–50%
  const s2Opacity = useTransform(scrollYProgress, [0.24, 0.32, 0.44, 0.52], [0, 1, 1, 0]);
  const s2X = useTransform(scrollYProgress, [0.24, 0.52], [-30, 0]);

  // Section 3: 52–75%
  const s3Opacity = useTransform(scrollYProgress, [0.52, 0.60, 0.72, 0.80], [0, 1, 1, 0]);
  const s3X = useTransform(scrollYProgress, [0.52, 0.80], [30, 0]);

  // Section 4: 78–100%
  const s4Opacity = useTransform(scrollYProgress, [0.78, 0.86, 0.96, 1.0], [0, 1, 1, 0]);
  const s4Y = useTransform(scrollYProgress, [0.78, 1.0], [40, 0]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {/* Section 1 – Hero intro */}
      <motion.div
        style={{ opacity: s1Opacity, y: s1Y }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      >
        <p
          className="font-mono text-xs tracking-[0.4em] text-[var(--accent)] mb-4 uppercase"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Based in Hyderabad, India
        </p>
        <h1
          className="font-display text-6xl md:text-8xl lg:text-9xl text-[var(--text)] leading-none glow"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Chaithanya
          <br />
          <em className="text-[var(--accent)]">Are</em>
        </h1>
        <p
          className="font-mono text-sm text-[var(--muted)] mt-6 tracking-widest uppercase cursor-blink"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Creative Developer
        </p>
        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute bottom-12 flex flex-col items-center gap-2"
        >
          <span
            className="font-mono text-[10px] text-[var(--muted)] tracking-widest"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            SCROLL
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-[var(--accent)] to-transparent" />
        </motion.div>
      </motion.div>

      {/* Section 2 – I build digital experiences */}
      <motion.div
        style={{ opacity: s2Opacity, x: s2X }}
        className="absolute inset-0 flex items-center justify-start px-12 md:px-24"
      >
        <div>
          <p
            className="font-mono text-xs tracking-[0.4em] text-[var(--accent)] mb-3 uppercase"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            — Mission
          </p>
          <h2
            className="font-display text-4xl md:text-6xl lg:text-7xl text-[var(--text)] leading-tight max-w-lg"
            style={{ fontFamily: "var(--font-display)" }}
          >
            I build{" "}
            <span className="text-[var(--accent)]">digital</span>
            <br />
            experiences.
          </h2>
          <p
            className="font-body text-sm text-[var(--muted)] mt-4 max-w-xs leading-relaxed"
          >
            From low-level C++ algorithms to full-stack web platforms — every layer of the stack, intentionally crafted.
          </p>
        </div>
      </motion.div>

      {/* Section 3 – Bridging design and engineering */}
      <motion.div
        style={{ opacity: s3Opacity, x: s3X }}
        className="absolute inset-0 flex items-center justify-end px-12 md:px-24"
      >
        <div className="text-right">
          <p
            className="font-mono text-xs tracking-[0.4em] text-[var(--accent)] mb-3 uppercase"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Philosophy —
          </p>
          <h2
            className="font-display text-4xl md:text-6xl lg:text-7xl text-[var(--text)] leading-tight max-w-lg"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Bridging{" "}
            <em className="text-[var(--accent)]">design</em>
            <br />& engineering.
          </h2>
          <p
            className="font-body text-sm text-[var(--muted)] mt-4 max-w-xs leading-relaxed ml-auto"
          >
            CGPA 8.3 — not just studying theory, but building things that exist in the world.
          </p>
        </div>
      </motion.div>

      {/* Section 4 – CTA transition */}
      <motion.div
        style={{ opacity: s4Opacity, y: s4Y }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      >
        <p
          className="font-mono text-xs tracking-[0.4em] text-[var(--accent)] mb-4 uppercase"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          B.Tech CSE — GRIET, 2028
        </p>
        <h2
          className="font-display text-5xl md:text-7xl text-[var(--text)] leading-none"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Let&apos;s{" "}
          <span className="text-[var(--accent)] glow">create</span>
          <br />
          something.
        </h2>
        <a
          href="#projects"
          className="pointer-events-auto mt-10 font-mono text-xs px-8 py-3 rounded-full bg-[var(--accent)] text-[#0a0a0a] font-medium hover:opacity-80 transition-opacity tracking-widest uppercase"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          View Work ↓
        </a>
      </motion.div>
    </div>
  );
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload all images
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    let loaded = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        loaded++;
        // Draw first frame once loaded
        if (loaded === 1 && i === 0) {
          drawFrame(0);
        }
      };
      imgs.push(img);
    }

    imagesRef.current = imgs;

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(frameIndexRef.current);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function drawFrame(index: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // object-fit: cover logic
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh);
  }

  // Scroll → frame
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      const idx = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(v * (TOTAL_FRAMES - 1))
      );

      if (idx !== frameIndexRef.current) {
        frameIndexRef.current = idx;
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(idx));
      }
    });
    return unsubscribe;
  }, [scrollYProgress]);

  return (
    <section ref={containerRef} className="relative" style={{ height: "500vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Fallback background */}
        <div className="absolute inset-0 bg-[#0a0a0a]" />

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: "block" }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none z-[5]"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(10,10,10,0.7) 100%)",
          }}
        />

        {/* Text Overlay */}
        <Overlay />

        {/* Corner decorations */}
        <div className="absolute bottom-8 left-8 z-20 pointer-events-none">
          <p
            className="font-mono text-[10px] text-[var(--muted)] tracking-widest"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            IEEE GRIET · HackerRank Advanced
          </p>
        </div>
        <div className="absolute bottom-8 right-8 z-20 pointer-events-none">
          <p
            className="font-mono text-[10px] text-[var(--muted)] tracking-widest"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            arechaithanya06@gmail.com
          </p>
        </div>
      </div>
    </section>
  );
}
