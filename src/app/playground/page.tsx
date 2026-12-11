import type { Metadata } from "next";
import PageFrame from "@/components/PageFrame";
import PlaygroundGallery, { type PlaygroundItem } from "@/components/PlaygroundGallery";

export const metadata: Metadata = {
  title: "Playground | Francine Paguio",
  description: "Extra projects Francine had fun working on: infographics, a Google Doodle, a book cover, websites and an ARG.",
};

const IMG = "/framer/playground";

/* Types of work for the filter, in the order they are listed. */
const types = ["Infographics", "Illustration", "Web Design", "UX Case Study"];

/* Rows as laid out on francine.design; items in a row sit on a shared
   bottom edge. */
const rows: PlaygroundItem[][] = [
  [
    {
      title: "Nutribullet Infographic",
      types: ["Infographics"],
      image: `${IMG}/nutribullet.png`,
      alt: "Infographic showing how to use the Nutribullet Pro 1000 in five steps",
      width: "min-[1200px]:w-[50.2%]",
    },
    {
      title: "Constellation Google Doodle",
      types: ["Illustration"],
      image: `${IMG}/google-doodle.png`,
      alt: "Google Doodle of constellations spelling Google over a night sky",
      width: "min-[1200px]:w-[46.2%]",
      fit: "contain",
    },
  ],
  [
    {
      title: "Ocean Vuong Book Redesign",
      types: ["Illustration"],
      image: `${IMG}/ocean-vuong.png`,
      alt: "Redesigned cover for On Earth We’re Briefly Gorgeous by Ocean Vuong, with butterflies",
      width: "min-[1200px]:w-[37.9%]",
      fit: "contain",
      rounded: true,
    },
    {
      title: "Infographic for Long-Term Water Advisories Reserves",
      types: ["Infographics"],
      image: `${IMG}/water-advisories.png`,
      alt: "Infographic “Canada’s Broken Promise” about long-term drinking water advisories on Indigenous reserves",
      width: "min-[1200px]:w-[59.1%]",
    },
  ],
  [
    {
      title: "Hackville (Hackathon club) 2025 Website",
      types: ["Web Design"],
      image: `${IMG}/hackville.png`,
      video: `${IMG}/hackville.mp4`,
      alt: "Hackville 2025 hackathon website",
      width: "min-[1200px]:w-[48.1%]",
    },
    {
      title: "Website Redesign and Conversion Improvement",
      types: ["Web Design"],
      image: `${IMG}/nexcreative.png`,
      video: `${IMG}/nexcreative.mp4`,
      alt: "NexCreative drone agriculture website, “Smarter Fields Start from Above”",
      width: "min-[1200px]:w-[48.2%]",
    },
  ],
  [
    {
      title: "ARG (alternate reality game) experience case study",
      types: ["UX Case Study"],
      image: `${IMG}/arg.png`,
      video: `${IMG}/arg.mp4`,
      alt: "Inhuman Resources, an ARG case study site",
      width: "min-[1200px]:w-[48.2%]",
    },
  ],
];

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

        <PlaygroundGallery rows={rows} types={types} />
      </div>
    </PageFrame>
  );
}
