"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] py-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p
          className="font-mono text-[10px] text-[var(--muted)] tracking-widest uppercase"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          © {year} Chaithanya Are
        </p>
        <p
          className="font-mono text-[10px] text-[var(--muted)] tracking-widest uppercase"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Built with Next.js · Framer Motion · Tailwind
        </p>
        <p
          className="font-mono text-[10px] text-[var(--muted)] tracking-widest uppercase"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          GRIET, Hyderabad
        </p>
      </div>
    </footer>
  );
}
