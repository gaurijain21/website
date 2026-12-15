import React, { useState } from "react";
import { AgentAvatar } from "./avatars";
import nvidiaInception from "../assets/images/nvidia-inception.webp";
import cherryWheelsCovers from "../assets/images/cherrywheels-covers.png";
import signLemonHelloGif from "../assets/images/signlemon-hello.gif";
import signLemonHelloStill from "../assets/images/signlemon-hello.webp";

type Demo = { animated: string; still: string; alt: string; caption: string };

// SignLemon demos. Each one needs a short description for screen readers,
// and a still frame to show when paused.
const signLemonMedia: Demo[] = [
  {
    animated: signLemonHelloGif,
    still: signLemonHelloStill,
    alt: "SignLemon stick figure signing \"Hello\" with a colored hand at its forehead",
    caption: "\"Hello\", signed by SignLemon",
  },
];

// The badge file has uneven white space around its border, so crop to the border box.
function NvidiaBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden bg-white ${className}`} style={{ aspectRatio: "1798 / 661" }}>
      <img
        src={nvidiaInception}
        alt="NVIDIA Inception Program"
        className="block max-w-none"
        style={{ width: "111.23%", marginTop: "-3.89%" }}
      />
    </div>
  );
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function SignDemo({ demo }: { demo: Demo }) {
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());

  return (
    <figure className="mx-auto w-full max-w-md">
      <img
        src={playing ? demo.animated : demo.still}
        alt={demo.alt}
        width={754}
        height={734}
        className="block h-auto w-full rounded-2xl bg-white"
      />
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-[#BDB7AA]">
        <span>{demo.caption}</span>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          className="min-h-11 rounded-full border border-[#BDB7AA] px-4 font-semibold text-oat hover:bg-[#34343E]"
        >
          {playing ? "Pause animation" : "Play animation"}
        </button>
      </figcaption>
    </figure>
  );
}

const stats = [
  { value: "4,600+", label: "signs and phrases" },
  { value: "1,500+", label: "words processed" },
  { value: "300+", label: "visitors" },
];

function SignLemon() {
  return (
    <article aria-labelledby="signlemon-title" className="flex flex-wrap items-center gap-8 rounded-[1.5rem] bg-ink p-5 text-oat sm:gap-12 sm:rounded-[2rem] sm:p-12">
      <div className="flex min-w-0 flex-[1_1_26rem] flex-col gap-5">
        <div className="flex flex-wrap items-center gap-3.5">
          <h3 id="signlemon-title" className="font-display text-[2rem] leading-none tracking-tight text-butter sm:text-[2.8rem]">
            SignLemon.com
          </h3>
          <span className="rounded-full border border-[#76B900] px-3 py-1.5 text-xs font-semibold text-[#A6E04A]">
            NVIDIA Inception member
          </span>
        </div>
        <p className="text-lg leading-snug text-white sm:text-xl">
          Type any sentence, get it signed back as an AI-generated animation.
        </p>
        <div className="flex flex-col gap-2.5 text-[#CFC9BC]">
          <p>
            <strong className="text-white">Problem.</strong> Recording sign language video is slow and expensive, so
            most learning tools only cover a few hundred words.
          </p>
          <p>
            <strong className="text-white">What I built.</strong> The product and its AI pipeline, end to end. It turns
            text into stick-figure animations and handles misspellings, slang, synonyms, numbers and fingerspelling.
          </p>
          <p>
            <strong className="text-white">Result.</strong> Real users, and accepted into NVIDIA Inception.
          </p>
        </div>
        <dl className="mt-1 grid grid-cols-3 gap-3 sm:gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end border-t border-[#45454F] pt-3">
              <dt className="text-xs text-[#BDB7AA] sm:text-sm">{stat.label}</dt>
              <dd className="font-display text-xl font-semibold text-white sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-[#BDB7AA]">Accessibility · AI · Engineering · Next.js, TypeScript, Firebase, Gemini API</p>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="https://signlemon.com/"
            className="inline-flex min-h-12 items-center rounded-full bg-butter px-6 font-semibold text-ink no-underline hover:bg-marker"
          >
            Try SignLemon
          </a>
          {signLemonMedia.length > 0 && (
            <NvidiaBadge className="h-14" />
          )}
        </div>
      </div>

      <div className="min-w-0 flex-[1_1_22rem]">
        {signLemonMedia.length > 0 ? (
          <div className="flex flex-col gap-6">
            {signLemonMedia.map((demo) => (
              <SignDemo key={demo.animated} demo={demo} />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-2xl bg-white p-8">
            <NvidiaBadge className="w-full max-w-sm" />
          </div>
        )}
      </div>
    </article>
  );
}

function CherryWheels() {
  return (
    <article aria-labelledby="cherrywheels-title" className="flex flex-wrap-reverse items-center gap-8 rounded-[1.5rem] border border-line bg-card p-5 sm:gap-12 sm:rounded-[2rem] sm:p-12">
      <div className="flex min-w-0 flex-[1_1_27rem] flex-col gap-3.5">
        <img
          src={cherryWheelsCovers}
          alt="Four wheelchairs fitted with CherryWheels designer wheel covers: pastel illustrations, glowing blue spokes, a rainbow flower and a pink mandala"
          className="block h-auto w-full rounded-2xl bg-white"
        />
        <div className="flex flex-col items-start gap-3 rounded-2xl bg-oat px-4 py-3.5 sm:flex-row sm:items-center sm:gap-3.5">
          <div className="flex shrink-0 gap-1.5">
            <AgentAvatar id="crew-1" size={56} />
            <AgentAvatar id="crew-2" size={56} bg="#F0DDD4" body="#B0533C" collar="#E7C96B" bulb="#75608F" cheeks={false} />
            <AgentAvatar id="crew-3" size={56} bg="#E7DFEC" body="#75608F" collar="#6F8A5B" bulb="#E9A48F" cheeks={false} />
          </div>
          <p className="text-sm text-muted">Run by two founders and a small crew of AI agents.</p>
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_25rem] flex-col gap-5">
        <div className="flex flex-wrap items-center gap-3.5">
          <h3 id="cherrywheels-title" className="font-display text-[2rem] leading-none tracking-tight text-clay sm:text-[2.8rem]">
            CherryWheels
          </h3>
          <span className="rounded-full bg-[#F0DDD4] px-3 py-1.5 text-xs font-semibold text-[#7E3626]">Co-founder</span>
        </div>
        <p className="text-lg leading-snug sm:text-xl">Designer wheel covers that champion accessibility, self-expression and confidence for wheelchair users.</p>
        <p className="text-muted">
          A women-founded social venture. I co-founded it and lead the product end to end, from design and e-commerce to
          growth, and I use AI agents to automate how we run the business.
        </p>
        <p className="text-sm text-muted">
          Featured in the Adobe Supplier Diversity Newsletter, UCSC Baskin Engineering and Marquis Who's Who.
        </p>
        <p className="text-sm text-muted">Product · AI agents · Accessibility</p>
        <div>
          <a
            href="https://cherrywheels.com/"
            className="inline-flex min-h-12 items-center rounded-full bg-clay px-6 font-semibold text-white no-underline hover:bg-[#7E3626]"
          >
            Visit CherryWheels
          </a>
        </div>
      </div>
    </article>
  );
}

export function CaseStudiesSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto flex max-w-6xl flex-col gap-5 px-5 pb-14 sm:gap-6 sm:px-8 sm:pb-24">
      <h2 id="work-title" className="mb-1 font-display text-3xl tracking-tight sm:mb-2 sm:text-4xl">
        Case studies
      </h2>
      <SignLemon />
      <CherryWheels />
    </section>
  );
}
