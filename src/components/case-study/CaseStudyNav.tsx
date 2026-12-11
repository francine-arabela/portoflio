"use client";

import { useEffect, useState } from "react";

export type CaseStudySection = { id: string; label: string };

/* Hand-drawn red squiggle that underlines the section you are reading, as on
   francine.design. */
export function Squiggle({ active }: { active: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 6"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-[5px] left-0 h-[6px] w-full overflow-visible"
    >
      <path
        d="M1 3.5 C 6 0.5, 10 0.5, 15 3.5 S 24 6.5, 30 3.5 S 40 0.5, 45 3.5 S 54 6.5, 59 3"
        fill="none"
        stroke="#8b0303"
        strokeWidth="1.6"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={active ? 0 : 1}
        className="transition-[stroke-dashoffset] duration-500 ease-out"
      />
    </svg>
  );
}

/* Sticky side navigation for case studies (desktop only). Each link jumps to
   its section; the section in view gets the squiggle. */
export default function CaseStudyNav({ title, sections }: { title: string; sections: CaseStudySection[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = sections[0]?.id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom of the page, the last section is the one in view.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1]?.id;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections]);

  return (
    <aside className="sticky top-[100px] hidden h-fit w-[294px] shrink-0 self-start min-[1200px]:block">
      <p className="w-[204px] font-mackinac text-[18px] leading-[1.2] text-[#3b3b3b]">{title}</p>
      <nav aria-label="Case study sections" className="mt-[25px]">
        <ul className="flex flex-col gap-[12.6px]">
          {sections.map((section) => {
            const active = section.id === activeId;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={active ? "location" : undefined}
                  className="group relative inline-block font-helvetica text-[14px] leading-[1.45] text-[#2a3132] transition-opacity hover:opacity-70"
                >
                  {section.label}
                  <Squiggle active={active} />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
