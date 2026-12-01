/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import PageFrame from "@/components/PageFrame";

export const metadata: Metadata = {
  title: "About | Francine Paguio",
  description: "About Francine Arabela Paguio, a product designer whose roots in design stem from art.",
};

const experience = [
  { role: "Product Designer", company: "Dori Labs", dates: "March 2026 – May 2026" },
  { role: "Web Designer", company: "NexCreative", dates: "Jan 2026 – March 2026" },
  { role: "Digital Platform Associate", company: "Sheridan", dates: "May 2024 – Aug 2025" },
  { role: "Visual and Web Designer", company: "Pixel Perfect", dates: "May 2025 – April 2026" },
  { role: "Design Team Lead", company: "Hackville", dates: "May 2024 – Aug 2025" },
  { role: "Visual and Web Designer", company: "Hackville", dates: "Aug 2023 - April 2024" },
];

/* About page from francine.design (/about). */
export default function AboutPage() {
  return (
    <PageFrame>
      <div className="mx-auto w-full max-w-[730px] px-5 pt-[60px] min-[810px]:px-10 min-[810px]:pt-[120px] min-[1200px]:max-w-[990px] min-[1200px]:px-[30px] min-[1200px]:pt-[160px]">
        {/* Intro */}
        <section className="flex flex-col items-center gap-[60px] min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:gap-[80px]">
          <img
            src="/framer/about/francine-photo.png"
            alt="Francine standing under a blossoming magnolia tree, as a taped-on photo"
            width={375}
            height={528}
            className="w-full max-w-[320px] min-[810px]:max-w-[400px] min-[1200px]:w-[375px] min-[1200px]:shrink-0"
          />
          <div className="w-full min-[1200px]:max-w-[435px]">
            <h1 className="font-mackinac text-[30px] leading-[1.2] text-[#323232]">Hi! I’m Francine</h1>
            <div className="mt-[20px] space-y-[20.8px] font-dm-sans text-[16px] leading-[1.4] text-text-body min-[810px]:leading-[1.3] min-[810px]:tracking-[-0.1px] min-[1200px]:mt-[32px]">
              <p>
                My roots in design stem from art. I’ve been drawing for as long as I can remember, and I’ve always loved
                creating from my own ideas and experiences.
              </p>
              <p>
                Between high school art classes, an unreasonable number of hours spent on PowerPoint SmartArt animations,
                and the impending doom of choosing a career, I found Sheridan’s Interaction Design program through a
                Reddit post. It just felt right.
              </p>
              <p>
                While figuring out what kind of designer I wanted to be, I kept coming back to the same thing:{" "}
                <em>projects that help people</em>. That’s what brought me to designing experiences for people.
              </p>
            </div>
          </div>
        </section>

        {/* Lifelong learner */}
        <section className="mx-auto mt-[80px] max-w-[650px] min-[810px]:mt-[120px] min-[1200px]:mt-[160px]">
          <h2 className="text-center font-mackinac text-[30px] leading-[1.2] text-[#323131]">Lifelong Learner and Enjoyer</h2>
          <p className="mt-[30px] font-inter text-[16px] leading-[1.2] text-black min-[810px]:mt-[48px]">
            After finishing school, I felt the importance of learning new things out of my own personal curiosity. I like
            to phrase that all of my life hobbies, interest and experiences are all part of my own “
            <em>creative ecosystem</em>”. Where all the different part of my life influence each other in a beneficial way.
          </p>
        </section>

        {/* Experience */}
        <section className="mt-[80px] min-[810px]:mt-[119px] min-[1200px]:mt-[159px]">
          <h2 className="font-mackinac text-[21px] leading-[1.2] text-[#323131]">Experience</h2>
          <ul className="mt-[25px]">
            {experience.map((job) => (
              <li
                key={`${job.role}-${job.company}`}
                className="grid grid-cols-1 gap-[1px] border-b border-[#d4d4d4] py-[16px] font-dm-sans text-[17px] leading-[1.2] last:border-b-0 min-[810px]:grid-cols-[40%_1fr_auto] min-[810px]:py-[20px]"
              >
                <span className="text-[#323232]">{job.role}</span>
                <span className="font-light text-text-body">{job.company}</span>
                <span className="font-light text-text-body min-[810px]:text-right">{job.dates}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageFrame>
  );
}
