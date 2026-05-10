"use client";

import { useState, useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Sovereignty", href: "#sovereignty" },
  { label: "Narrative",   href: "#narrative" },
  { label: "Economy",     href: "#economy" },
  { label: "Dignity",     href: "#dignity" },
  { label: "Democracy",   href: "#democracy" },
  { label: "Verdict",     href: "#verdict" },
];

export function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-300
        ${scrolled ? "nav-scrolled-bg py-3" : "py-5 bg-transparent"}
      `}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#top" className="flex flex-col leading-none group no-underline">
          <span className="font-[family-name:var(--font-mono)] text-[9px] tracking-[0.18em] uppercase text-[--color-ink-faint] dark:text-[--color-chalk-faint]">
            Audit Report
          </span>
          <span className="font-[family-name:var(--font-display)] font-black text-[18px] leading-tight text-[--color-ink] dark:text-[--color-chalk] group-hover:text-[--color-saffron] transition-colors duration-150">
            The Great Betrayal
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link no-underline">
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] cursor-pointer bg-transparent border-0"
          >
            {[0,1,2].map((i) => (
              <span
                key={i}
                className={`
                  block h-[1.5px] bg-[--color-ink] dark:bg-[--color-chalk]
                  transition-all duration-200
                  ${i === 0 ? menuOpen ? "w-5 rotate-45 translate-y-[6.5px]" : "w-5" : ""}
                  ${i === 1 ? menuOpen ? "w-0 opacity-0" : "w-4" : ""}
                  ${i === 2 ? menuOpen ? "w-5 -rotate-45 -translate-y-[6.5px]" : "w-5" : ""}
                `}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`
        lg:hidden overflow-hidden transition-all duration-300
        ${menuOpen
          ? "max-h-80 border-t border-[--color-border-light] dark:border-[--color-border-dk-light]"
          : "max-h-0"
        }
        bg-[--color-paper] dark:bg-[--color-void-raised]
      `}>
        <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="nav-link no-underline"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
