import React from "react";

export function ResearchSection() {
  return (
    <section id="research" aria-labelledby="research-title" className="border-y border-[#D5DEE9] bg-[#E9EEF4]">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-6 px-5 py-14 sm:gap-12 sm:px-8 sm:py-20">
        <div className="flex-[1_1_17rem]">
          <h2 id="research-title" className="mb-3 font-display text-3xl tracking-tight sm:text-4xl">
            Research
          </h2>
          <p className="text-muted">
            Testing whether the tools we trust to judge accessibility actually work, and building new ways to sense space.
          </p>
        </div>
        <div className="flex min-w-0 flex-[2_1_32rem] flex-col gap-4">
          <a
            href="https://arxiv.org/abs/2609.33160"
            className="lift block rounded-2xl border border-[#D5DEE9] bg-card p-5 sm:p-7 text-ink no-underline"
          >
            <p className="mb-1.5 text-xs font-semibold text-slateblue">arXiv preprint · 2026</p>
            <h3 className="mb-2 font-display text-xl font-semibold">
              PDFa11yMut: Mutation-Based Evaluation of PDF Accessibility Validators
            </h3>
            <p className="text-[0.95rem] text-muted">We break accessible PDFs on purpose and check which validators notice.</p>
          </a>
          <div className="rounded-2xl border border-[#D5DEE9] bg-card p-5 sm:p-7">
            <p className="mb-1.5 text-xs font-semibold text-slateblue">AI Lab @ UC Santa Cruz · Ongoing</p>
            <h3 className="mb-2 font-display text-xl font-semibold">Touching Space</h3>
            <p className="text-[0.95rem] text-muted">
              An audio and haptic map system that helps blind and low-vision people understand and move through spaces.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
