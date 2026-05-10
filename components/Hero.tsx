"use client";

import { useEffect, useState } from "react";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 80); return () => clearTimeout(t); }, []);

  const vis = mounted ? "" : "opacity-0";

  return (
    <section id="top" className="relative min-h-svh flex flex-col justify-center overflow-hidden pt-24 pb-20 px-4 sm:px-6">
      <div className="hero-bg-grid absolute inset-0 pointer-events-none" />
      <div className="hero-blob-saffron absolute inset-0 pointer-events-none" />
      <div className="hero-blob-navy absolute inset-0 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto w-full">

        <div className={`stamp-badge mb-8 ${vis} ${mounted ? "anim-fade-in d-100" : ""}`}>
          Classified: Public Interest Document · Period: 1947–2014
        </div>

        <div className={`mb-8 ${vis} ${mounted ? "anim-fade-up d-200" : ""}`}>
          <span className="hero-the">The</span>
          <span className="hero-line-great">Great</span>
          <span className="hero-line-betrayal">Betrayal</span>
        </div>

        <div className={`mb-8 ${vis} ${mounted ? "anim-fade-in d-300" : ""}`}>
          <div className="tricolor max-w-[128px]">
            <div className="tc-saffron" />
            <div className="tc-white" />
            <div className="tc-navy" />
          </div>
        </div>

        <p className={`hero-subtitle mb-10 ${vis} ${mounted ? "anim-fade-up d-400" : ""}`}>
          A formal audit of governance failures, strategic disasters, and
          civilizational suppression under Congress-led rule — 1947 to 2014.
        </p>

        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12 max-w-3xl ${vis} ${mounted ? "anim-fade-up d-500" : ""}`}>
          {[
            { value: "67",     unit: "Years",  label: "of Congress-era rule" },
            { value: "₹3.5L",  unit: "Crore",  label: "documented scam losses" },
            { value: "3,000+", unit: "Killed", label: "in the 1984 Delhi pogrom" },
            { value: "8M",     unit: "Forced", label: "sterilizations, Emergency" },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-unit">{s.unit}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className={`exec-summary max-w-2xl ${vis} ${mounted ? "anim-fade-up d-600" : ""}`}>
          <p className="text-[15px] leading-relaxed text-[--color-ink-soft] dark:text-[--color-chalk-soft]">
            This document does not seek balance for its own sake. Where failures
            are documented, they are named without euphemism. The standard
            applied is simple:{" "}
            <strong className="font-semibold text-[--color-ink] dark:text-[--color-chalk]">
              did the government serve the people, protect the nation, and honor
              the Constitution?
            </strong>{" "}
            The record speaks for itself.
          </p>
        </div>

        <div className={`scroll-cue mt-16 ${vis} ${mounted ? "anim-fade-in d-700" : ""}`}>
          <div className="scroll-tick" />
          Scroll to read the audit
        </div>
      </div>
    </section>
  );
}
