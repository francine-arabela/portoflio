"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { AutoplayVideo } from "@/components/case-study/interactive";
import { Squiggle } from "@/components/case-study/CaseStudyNav";

export type PlaygroundItem = {
  title: string;
  image: string;
  alt: string;
  video?: string;
  /** Types of work this piece belongs to; drives the filter. */
  types: string[];
  /** Width on desktop when shown in its original row, as a share of the grid. */
  width: string;
  fit?: "cover" | "contain";
  rounded?: boolean;
};

const ALL = "All work";

function Item({ item, width }: { item: PlaygroundItem; width: string }) {
  return (
    <figure className={`group w-full ${width}`}>
      <div className={`relative overflow-hidden ${item.rounded ? "rounded-[9px]" : ""}`}>
        {item.video ? (
          <div className="aspect-[495/296]">
            <AutoplayVideo src={item.video} poster={item.image} />
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.alt}
            className={`block w-full ${item.fit === "contain" ? "object-contain" : "object-cover"}`}
          />
        )}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/90 px-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <p className="text-center font-dm-sans text-[18px] leading-[1.35] text-[#141414]">{item.title}</p>
        </div>
      </div>
      {/* Touch screens have no hover, so show the title underneath instead. */}
      <figcaption className="mt-[10px] px-5 text-center font-dm-sans text-[15px] leading-[1.35] text-[#141414] [@media(hover:hover)]:sr-only">
        {item.title}
      </figcaption>
    </figure>
  );
}

/* Playground grid with a "type of work" filter: a sticky side list on
   desktop (styled like the case study side nav) and a row of tag chips on
   tablet and phone. */
export default function PlaygroundGallery({ rows, types }: { rows: PlaygroundItem[][]; types: string[] }) {
  const [active, setActive] = useState(ALL);
  const all = rows.flat();
  const filters = [ALL, ...types];
  const count = (type: string) => (type === ALL ? all.length : all.filter((i) => i.types.includes(type)).length);

  // "All work" keeps the hand-tuned rows from francine.design; a filtered view
  // pairs the matching pieces two to a row at equal widths.
  const shown: { item: PlaygroundItem; width: string }[][] =
    active === ALL
      ? rows.map((row) => row.map((item) => ({ item, width: item.width })))
      : all
          .filter((i) => i.types.includes(active))
          .reduce<{ item: PlaygroundItem; width: string }[][]>((acc, item, n) => {
            const cell = { item, width: "min-[1200px]:w-[48%]" };
            if (n % 2 === 0) acc.push([cell]);
            else acc[acc.length - 1].push(cell);
            return acc;
          }, []);

  return (
    <div className="mx-auto mt-[32px] w-full max-w-[1232px] min-[810px]:mt-[56px] min-[1200px]:mt-[63px] min-[1200px]:flex min-[1200px]:gap-[40px] min-[1200px]:px-[30px]">
      {/* Desktop: sticky side list */}
      <aside className="sticky top-[100px] hidden h-fit w-[190px] shrink-0 self-start min-[1200px]:block">
        <p className="font-mackinac text-[18px] leading-[1.2] text-[#3b3b3b]">Type of work</p>
        <ul className="mt-[25px] flex flex-col gap-[12.6px]">
          {filters.map((type) => {
            const on = type === active;
            return (
              <li key={type}>
                <button
                  type="button"
                  onClick={() => setActive(type)}
                  aria-pressed={on}
                  className="relative inline-block cursor-pointer text-left font-helvetica text-[14px] leading-[1.45] text-[#2a3132] transition-opacity hover:opacity-70"
                >
                  {type}
                  <span className="ml-[6px] text-[#8a8a8a]">{count(type)}</span>
                  <Squiggle active={on} />
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Tablet and phone: chips */}
      <div
        role="group"
        aria-label="Type of work"
        className="flex flex-wrap justify-center gap-[10px] px-5 min-[1200px]:hidden"
      >
        {filters.map((type) => {
          const on = type === active;
          return (
            <button
              key={type}
              type="button"
              onClick={() => setActive(type)}
              aria-pressed={on}
              className={`cursor-pointer rounded-[5px] px-[10px] py-[7.5px] font-dm-sans text-[12px] uppercase leading-[1.2] tracking-[0.06em] transition-colors ${
                on ? "bg-brand text-white" : "bg-tag-bg text-tag-text hover:bg-[#e6e6e6]"
              }`}
            >
              {type} <span className={on ? "text-white/70" : "text-[#8a8a8a]"}>{count(type)}</span>
            </button>
          );
        })}
      </div>

      <div
        key={active}
        className="mx-auto mt-[40px] flex w-full animate-[playground-fade_400ms_ease-out] flex-col gap-[60px] min-[810px]:mt-[56px] min-[810px]:max-w-[472px] min-[810px]:gap-[70px] min-[1200px]:mt-0 min-[1200px]:max-w-[970px] min-[1200px]:flex-1 min-[1200px]:gap-[100px]"
      >
        {shown.map((row) => (
          <div
            key={row[0].item.title}
            className={`flex flex-col items-center gap-[60px] min-[810px]:gap-[70px] min-[1200px]:flex-row min-[1200px]:items-end min-[1200px]:gap-0 ${
              row.length > 1 ? "min-[1200px]:justify-between" : "min-[1200px]:justify-center"
            }`}
          >
            {row.map(({ item, width }) => (
              <Item key={item.title} item={item} width={width} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
