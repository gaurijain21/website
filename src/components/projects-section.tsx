import React from "react";

type Hat = { name: string; className: string };

const hats = {
  a11y: { name: "Accessibility", className: "bg-[#DCE5D3] text-[#3D5530]" },
  product: { name: "Product", className: "bg-[#E7DFEC] text-[#4F3D68]" },
  agents: { name: "AI agents", className: "bg-[#F3E8C8] text-[#5E4A12]" },
  eng: { name: "Engineering", className: "bg-[#F0DDD4] text-[#7E3626]" },
} satisfies Record<string, Hat>;

type Project = {
  status: string;
  name: string;
  description: string;
  hats: Hat[];
  link?: string;
};

const projects: Project[] = [
  {
    status: "Live",
    name: "Accessibility Checker",
    description: "Paste a URL, get every accessibility issue ranked by severity, so teams fix the worst barriers first.",
    hats: [hats.a11y, hats.eng],
    link: "https://a11ywebcheck.vercel.app/",
  },
  {
    status: "CalHacks",
    name: "AI navigation for blind users",
    description: "Live video and AI agents describe what's around you, turning surroundings into spoken directions.",
    hats: [hats.agents, hats.a11y],
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7389786940994293760/",
  },
  {
    status: "In progress",
    name: "Sign language recognition",
    description: "The other direction from SignLemon: a model that reads signs from a camera and turns them into text.",
    hats: [hats.eng, hats.a11y],
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7432535551771279360/",
  },
  {
    status: "In progress",
    name: "Hybrid Note",
    description: "An OCR pipeline that turns scanned handwritten notes into searchable, structured text.",
    hats: [hats.eng, hats.product],
  },
  {
    status: "Live",
    name: "The accessibility collage",
    description: "A world-record attempt: the largest digital collage of accessibility advocates, groups and allies.",
    hats: [hats.a11y, hats.product],
    link: "https://tinyurl.com/Collage25",
  },
  {
    status: "Overture Maps",
    name: "Places-to-buildings matcher",
    description: "Spatial joins and nearest-neighbor matching link points of interest to buildings, with confidence scores.",
    hats: [hats.eng],
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-5 pb-14 sm:px-8 sm:pb-24">
      <h2 id="projects-title" className="mb-5 font-display text-3xl tracking-tight sm:mb-7 sm:text-4xl">
        More projects
      </h2>
      <ul className="grid list-none grid-cols-[repeat(auto-fit,minmax(18rem,1fr))] gap-4 p-0">
        {projects.map((project) => (
          <li key={project.name} className="lift flex flex-col gap-2 rounded-3xl border border-line bg-card p-5 sm:gap-2.5 sm:p-6">
            <p className="text-xs font-semibold text-muted">{project.status}</p>
            <h3 className="font-display text-xl font-semibold">{project.name}</h3>
            <p className="flex-grow text-[0.95rem] text-muted">{project.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.hats.map((hat) => (
                <span key={hat.name} className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${hat.className}`}>
                  {hat.name}
                </span>
              ))}
            </div>
            {project.link && (
              <a href={project.link} className="mt-1 inline-block py-2 text-sm font-semibold text-slateblue underline underline-offset-4 hover:text-ink">
                View {project.name}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
