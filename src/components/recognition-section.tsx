import React from "react";

const awards = [
  { title: "NVIDIA Inception", detail: "SignLemon accepted", highlight: true },
  { title: "Top 2", detail: "NVIDIA x ASUS Hackathon" },
  { title: "1st place", detail: "Launchpad Entrepreneurship Competition" },
  { title: "Top 15 finalist", detail: "Startup World Cup" },
  { title: "Dean's Honors", detail: "UC Santa Cruz · GPA 3.96" },
  { title: "AWS Certified", detail: "Cloud Practitioner" },
  { title: "Adobe Certified", detail: "Document Cloud Business Practitioner" },
];

export function RecognitionSection() {
  return (
    <section aria-labelledby="recognition-title" className="mx-auto max-w-6xl px-5 pb-14 sm:px-8 sm:pb-24">
      <h2 id="recognition-title" className="mb-5 font-display text-3xl tracking-tight sm:mb-6 sm:text-4xl">
        Recognition
      </h2>
      <ul className="grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-[repeat(auto-fit,minmax(12.5rem,1fr))] sm:gap-3.5">
        {awards.map((award) => (
          <li
            key={award.title}
            className={`rounded-2xl p-4 sm:p-5 ${award.highlight ? "bg-[#E6EFD8]" : "border border-line bg-card"}`}
          >
            <p className="font-semibold">{award.title}</p>
            <p className="mt-0.5 text-sm text-muted">{award.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
