"use client";
import { useEffect, useRef, useState } from "react";

const SCAMS = [
  { amount: "₹1.76L Cr", name: "2G Spectrum Scam", year: "2008", desc: "Telecom licences allocated at 2001 prices. 122 licences cancelled by Supreme Court order.", source: "CAG Report 2010" },
  { amount: "₹1.86L Cr", name: "Coalgate",         year: "2012", desc: "Coal blocks allocated without competitive bidding. Multiple ministers subsequently convicted.", source: "CAG Report 2012" },
  { amount: "₹70,000 Cr", name: "CWG Scam",        year: "2010", desc: "Contract inflation on a global scale — including ₹4,000/roll toilet paper. Global embarrassment.", source: "CBI / CAG" },
  { amount: "₹64 Cr",    name: "Bofors Kickbacks",  year: "1987", desc: "Swedish howitzer kickbacks. Middleman Quattrocchi linked to Gandhi family and allowed to flee India.", source: "CBI / JPC" },
  { amount: "₹2,000 Cr", name: "Jeep Scandal",      year: "1948", desc: "Independent India's first scam — 2,000 army jeeps ordered, 155 arrived unusable. Official promoted to Defence Minister.", source: "Parliamentary Record" },
  { amount: "₹176 Cr",   name: "LIC–Mundhra",       year: "1957", desc: "State-owned LIC pressured to buy fraudulent shares. India's first documented government–business corruption nexus.", source: "Chagla Commission" },
];

function ScamCard({ s, index }: { s: typeof SCAMS[number]; index: number }) {
  const [vis, setVis] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); ob.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scam-card ${vis ? "visible" : ""}`}
      style={{ transitionDelay: vis ? `${index * 70}ms` : "0ms" }}
    >
      <div className="font-[family-name:var(--font-display)] font-black text-[28px] leading-none text-crimson">
        {s.amount}
      </div>
      <div className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-saffron mt-1">
        {s.year}
      </div>
      <div className="font-[family-name:var(--font-display)] font-bold text-[15px] mt-2 text-ink dark:text-chalk">
        {s.name}
      </div>
      <p className="text-[12.5px] leading-relaxed text-ink-muted dark:text-chalk-muted mt-1.5">
        {s.desc}
      </p>
      <div className="mt-3 pt-2.5 border-t border-border-light dark:border-border-dk-light font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest text-ink-faint dark:text-chalk-faint">
        Source: {s.source}
      </div>
    </div>
  );
}

export function ScamGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
      {SCAMS.map((s, i) => <ScamCard key={s.name} s={s} index={i} />)}
    </div>
  );
}
