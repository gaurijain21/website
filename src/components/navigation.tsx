import React, { useEffect, useState } from "react";
import profilePhoto from "./Gauri.png";

const textSizes = [
  { label: "Normal text size", px: 16, glyph: "text-[13px]" },
  { label: "Larger text", px: 18, glyph: "text-[16px]" },
  { label: "Largest text", px: 20, glyph: "text-[19px]" },
];

const links = [
  { href: "#work", label: "Work" },
  { href: "#research", label: "Research" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

function TextSizeSwitch() {
  const [size, setSize] = useState(() => {
    const saved = Number(localStorage.getItem("text-size"));
    return Number.isInteger(saved) && saved >= 0 && saved < textSizes.length ? saved : 0;
  });

  useEffect(() => {
    document.documentElement.style.fontSize = `${textSizes[size].px}px`;
    localStorage.setItem("text-size", String(size));
  }, [size]);

  return (
    <div role="group" aria-label="Text size" className="hidden items-center gap-1 rounded-full border border-[#D8D0BE] bg-card p-1 sm:flex">
      {textSizes.map((option, i) => (
        <button
          key={option.label}
          type="button"
          aria-label={option.label}
          aria-pressed={size === i}
          onClick={() => setSize(i)}
          className={`h-11 w-11 rounded-full font-bold ${option.glyph} ${
            size === i ? "bg-ink text-white" : "bg-transparent text-ink hover:bg-oat"
          }`}
        >
          A
        </button>
      ))}
    </div>
  );
}

export function Navigation() {
  return (
    <header className="border-b border-line">
      <a
        href="#main"
        className="absolute -left-[9999px] top-3 z-50 rounded-full bg-ink px-5 py-3 font-semibold text-white focus:left-4"
      >
        Skip to main content
      </a>
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3 sm:px-8 sm:py-4">
        <a href="#main" className="flex items-center gap-3 font-display text-lg font-bold text-ink no-underline">
          <img src={profilePhoto} alt="" className="h-10 w-10 rounded-full object-cover" />
          Gauri Jain
        </a>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="inline-block px-1 py-2.5 text-[0.95rem] font-medium text-ink no-underline hover:underline">
              {link.label}
            </a>
          ))}
          <TextSizeSwitch />
        </div>
      </nav>
    </header>
  );
}
