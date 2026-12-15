import React from "react";
import { AccessibilityAvatar, AgentAvatar, EngineeringAvatar, ProductAvatar } from "./avatars";

const team = [
  {
    name: "Accessibility",
    Avatar: AccessibilityAvatar,
    blurb: "Research and tools so products work for blind, Deaf and disabled people.",
  },
  {
    name: "Product",
    Avatar: ProductAvatar,
    blurb: "From a user's problem to a shipped feature: strategy, experiments, launches.",
  },
  {
    name: "AI agents",
    Avatar: AgentAvatar,
    blurb: "Agents that run real workflows, like CherryWheels' influencer outreach.",
  },
  {
    name: "Engineering",
    Avatar: EngineeringAvatar,
    blurb: "Full-stack apps, data pipelines and ML, shipped to real users.",
  },
];

export function HeroSection() {
  return (
    <section className="mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-5 pb-24 pt-20 sm:px-8">
      <div className="flex min-w-0 flex-[1_1_30rem] flex-col gap-6">
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">
          Computer Science @ UC Santa Cruz · San Jose, CA
        </p>
        <h1 className="font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-[3.6rem]">
          <span className="marker">Gauri Jain.</span> I bring together software engineering, product strategy, and
          agentic AI.
        </h1>
        <p className="max-w-[34rem] text-lg text-muted">
          A product-minded software engineer. I've launched two live products, SignLemon and CherryWheels, shipped
          code at Overture Maps and Benetech, and published accessibility research.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#work"
            className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-white no-underline hover:bg-black"
          >
            See my work
          </a>
          <a
            href="mailto:iamgaurijain@gmail.com"
            className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-ink px-6 font-semibold text-ink no-underline hover:bg-card"
          >
            Email me
          </a>
          <a
            href="https://www.linkedin.com/in/gaurijain21"
            className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-ink px-6 font-semibold text-ink no-underline hover:bg-card"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="min-w-0 flex-[1_1_28rem]">
        <p className="mb-3.5 text-sm font-semibold text-muted">
          Meet the team <span className="font-normal">(it's all me)</span>
        </p>
        <ul className="grid list-none grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-3.5 p-0">
          {team.map(({ name, Avatar, blurb }) => (
            <li key={name} className="wiggle flex flex-col gap-2 rounded-3xl border border-line bg-card p-5">
              <Avatar />
              <p className="font-display text-lg font-semibold">{name}</p>
              <p className="text-sm text-muted">{blurb}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
