import React from "react";

const outlineButton =
  "inline-flex min-h-12 items-center rounded-full border-[1.5px] border-oat px-6 font-semibold text-oat no-underline hover:bg-[#34343E]";

export function ContactSection() {
  return (
    <footer id="contact" className="bg-ink text-oat">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 pb-10 pt-14 sm:gap-8 sm:px-8 sm:pb-12 sm:pt-24">
        <h2 className="max-w-[15em] font-display text-[2.2rem] leading-[1.05] tracking-tight sm:text-5xl">
          Building something? <span className="text-butter">Let's talk.</span>
        </h2>
        <p className="max-w-[36rem] text-[#CFC9BC]">
          Open to product, software engineering and AI agent roles, and to anyone building for people who usually get
          left out.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:iamgaurijain@gmail.com"
            className="inline-flex min-h-12 items-center rounded-full bg-butter px-6 font-semibold text-ink no-underline hover:bg-marker"
          >
            iamgaurijain@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/gaurijain21" className={outlineButton}>
            LinkedIn
          </a>
          <a href="https://github.com/gaurijain21" className={outlineButton}>
            GitHub
          </a>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-[#45454F] pt-6 text-sm text-[#BDB7AA]">
          <p>
            This site works with a keyboard (with a skip link and visible focus), meets WCAG AA contrast, lets you change
            the text size, and skips animation if your device asks for less motion.
          </p>
          <p className="text-oat">Built with love, and for everyone, by Gauri Jain.</p>
        </div>
      </div>
    </footer>
  );
}
