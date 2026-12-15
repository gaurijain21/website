import React from "react";
import adobeLogo from "../assets/logos/adobe1.png";
import benetechLogo from "../assets/logos/benetech.jfif";
import cherryWheelsLogo from "../assets/logos/cherrywheels.jpg";
import cruzHacksLogo from "../assets/logos/Cruzhacks.png";
import overtureLogo from "../assets/logos/omf.png";
import ucscLogo from "../assets/logos/ucsc1.jpg";

type Role = {
  when: string;
  role: string;
  org: string;
  what: string;
  logo: string;
};

const roles: Role[] = [
  {
    when: "Jul - Oct 2026",
    role: "Partner Acquisition Intern",
    org: "Benetech (Bookshare)",
    what: "Built an accessibility web-checking tool to find partner institutions, and ran growth experiments for Bookshare.",
    logo: benetechLogo,
  },
  {
    when: "Apr 2026 - Present",
    role: "Software Engineer Intern",
    org: "Overture Maps Foundation",
    what: "Geospatial pipelines linking places to buildings and addresses, with confidence scoring on noisy map data.",
    logo: overtureLogo,
  },
  {
    when: "Apr 2026 - Present",
    role: "Undergrad Researcher",
    org: "AI Lab @ UC Santa Cruz",
    what: "Touching Space: audio and haptic maps for blind and low-vision users.",
    logo: ucscLogo,
  },
  {
    when: "Sep 2025 - Present",
    role: "Engineering Team",
    org: "CruzHacks",
    what: "Ship web features for UCSC's largest hackathon, 600+ hackers.",
    logo: cruzHacksLogo,
  },
  {
    when: "Oct 2024 - Present",
    role: "Student Ambassador",
    org: "Adobe",
    what: "Pre-launch testing of Adobe products, including Firefly, and campus workshops.",
    logo: adobeLogo,
  },
  {
    when: "Sep 2024 - Present",
    role: "Co-founder",
    org: "CherryWheels",
    what: "Lead product end to end and automate operations with AI agents.",
    logo: cherryWheelsLogo,
  },
  {
    when: "Jan 2023 - Jan 2024",
    role: "Research Intern",
    org: "Adobe Readability Research",
    what: "Studied 70+ papers on how fonts affect reading for dyslexic and non-dyslexic readers.",
    logo: adobeLogo,
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-24">
      <h2 id="experience-title" className="mb-5 font-display text-3xl tracking-tight sm:mb-7 sm:text-4xl">
        Experience
      </h2>
      <ol className="list-none border-t border-line p-0">
        {roles.map((item) => (
          <li key={`${item.org}-${item.role}`} className="flex items-start gap-4 border-b border-line py-4 sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:py-5">
            <img
              src={item.logo}
              alt=""
              className="h-11 w-11 shrink-0 sm:h-[52px] sm:w-[52px] rounded-[14px] border border-line bg-white object-contain p-1.5"
            />
            <span className="hidden basis-40 pt-3 text-sm text-muted sm:block">{item.when}</span>
            <div className="min-w-0 flex-1 sm:flex-[1_1_24rem] sm:pt-2.5">
              <p className="text-xs text-muted sm:hidden">{item.when}</p>
              <p className="text-[1.05rem] font-semibold">
                {item.role} <span className="font-normal text-muted">· {item.org}</span>
              </p>
              <p className="mt-1 text-[0.95rem] text-muted">{item.what}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
