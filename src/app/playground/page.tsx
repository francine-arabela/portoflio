/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import PageFrame from "@/components/PageFrame";
import { AutoplayVideo } from "@/components/case-study/interactive";

export const metadata: Metadata = {
  title: "Playground | Francine Paguio",
  description: "Extra projects Francine had fun working on: infographics, a Google Doodle, a book cover, websites and an ARG.",
};

const IMG = "/framer/playground";

type Item = {
  title: string;
  image: string;
  alt: string;
  video?: string;
  /** Width on desktop, as a share of the 1028px grid. */
  width: string;
  fit?: "cover" | "contain";
  rounded?: boolean;
};

/* Rows as laid out on francine.design; items in a row sit on a shared
   bottom edge. */
const rows: Item[][] = [
  [
    {
      title: "Nutribullet Infographic",
      image: `${IMG}/nutribullet.png`,
      alt: "Infographic showing how to use the Nutribullet Pro 1000 in five steps",
      width: "min-[1200px]:w-[50.2%]",
    },
    {
      title: "Constellation Google Doodle",
      image: `${IMG}/google-doodle.png`,
      alt: "Google Doodle of constellations spelling Google over a night sky",
      width: "min-[1200px]:w-[46.2%]",
      fit: "contain",
    },
  ],
  [
    {
      title: "Ocean Vuong Book Redesign",
      image: `${IMG}/ocean-vuong.png`,
      alt: "Redesigned cover for On Earth We’re Briefly Gorgeous by Ocean Vuong, with butterflies",
      width: "min-[1200px]:w-[37.9%]",
      fit: "contain",
      rounded: true,
    },
    {
      title: "Infographic for Long-Term Water Advisories Reserves",
      image: `${IMG}/water-advisories.png`,
      alt: "Infographic “Canada’s Broken Promise” about long-term drinking water advisories on Indigenous reserves",
      width: "min-[1200px]:w-[59.1%]",
    },
  ],
  [
    {
      title: "Hackville (Hackathon club) 2025 Website",
      image: `${IMG}/hackville.png`,
      video: `${IMG}/hackville.mp4`,
      alt: "Hackville 2025 hackathon website",
      width: "min-[1200px]:w-[48.1%]",
    },
    {
      title: "Website Redesign and Conversion Improvement",
      image: `${IMG}/nexcreative.png`,
      video: `${IMG}/nexcreative.mp4`,
      alt: "NexCreative drone agriculture website, “Smarter Fields Start from Above”",
      width: "min-[1200px]:w-[48.2%]",
    },
  ],
  [
    {
      title: "ARG (alternate reality game) experience case study",
      image: `${IMG}/arg.png`,
      video: `${IMG}/arg.mp4`,
      alt: "Inhuman Resources, an ARG case study site",
      width: "min-[1200px]:w-[48.2%]",
    },
  ],
];

function PlaygroundItem({ item }: { item: Item }) {
  return (
    <figure className={`group w-full ${item.width}`}>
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

/* Playground page from francine.design (/playground). */
export default function PlaygroundPage() {
  return (
    <PageFrame>
      <div className="pt-[40px] min-[810px]:pt-[80px] min-[1200px]:pt-[108px]">
        <h1 className="text-center font-mackinac-book text-[50px] font-[350] leading-[1.2] text-brand min-[810px]:text-[62px]">
          Playground
        </h1>
        <p className="mt-[20px] px-5 text-center font-dm-sans text-[16px] leading-[1.3] text-[#2a3132] min-[1200px]:mt-[45px]">
          Extra projects that I had fun working on!
        </p>

        <div className="mx-auto mt-[40px] flex w-full flex-col gap-[60px] min-[810px]:mt-[78px] min-[810px]:max-w-[472px] min-[810px]:gap-[70px] min-[1200px]:mt-[63px] min-[1200px]:max-w-[1088px] min-[1200px]:gap-[100px] min-[1200px]:px-[30px]">
          {rows.map((row) => (
            <div
              key={row[0].title}
              className={`flex flex-col items-center gap-[60px] min-[810px]:gap-[70px] min-[1200px]:flex-row min-[1200px]:items-end min-[1200px]:gap-0 ${
                row.length > 1 ? "min-[1200px]:justify-between" : "min-[1200px]:justify-center"
              }`}
            >
              {row.map((item) => (
                <PlaygroundItem key={item.title} item={item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </PageFrame>
  );
}
