/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageFrame from "@/components/PageFrame";
import {
  Body,
  CaseStudyLayout,
  Heading,
  HeroButton,
  Kicker,
  LessonCard,
  MetaGrid,
  Section,
  StatCard,
} from "@/components/case-study/blocks";
import {
  AutoplayVideo,
  BeforeAfterCarousel,
  ExpandableImage,
  ImageTabs,
  type BeforeAfterSlide,
} from "@/components/case-study/interactive";

export const metadata: Metadata = {
  title: "SafeGuard: job scam detection and recovery | Francine Paguio",
  description:
    "Case study: SafeGuard, a real-time platform that helps immigrants and newcomers prevent, mitigate and recover from online job scams. RTI pitch challenge, second place.",
};

/* Case study 2 from francine.design (/casestudy-2). */

const TITLE = "SafeGuard";
const IMG = "/framer/safeguard";

/* The SafeGuard prototype in Figma, opened by the "View Prototype" button. */
const PROTOTYPE_HREF =
  "https://www.figma.com/proto/0XNuNqiGutjRQHFtazjTqr/Prototype?page-id=798%3A2299&node-id=798-2762&scaling=scale-down&content-scaling=fixed&starting-point-node-id=798%3A2762&show-proto-sidebar=1&t=3FP0aoLvHpQeGtpo-1";

const sections = [
  { id: "project-overview", label: "Overview" },
  { id: "problem-space", label: "Problem" },
  { id: "the-solution", label: "Solution" },
  { id: "problem-space-define", label: "Problem Space Narrative" },
  { id: "market-gaps", label: "Market Gaps" },
  { id: "persona", label: "Persona" },
  { id: "ideation", label: "Ideation" },
  { id: "testing", label: "Testing" },
  { id: "lessons-learned", label: "Reflection" },
];

const slides: BeforeAfterSlide[] = [
  {
    title: "Dashboard",
    before: {
      src: `${IMG}/dashboard-before.png`,
      alt: "Dashboard before testing",
      notes: [
        "Participants were confused by the dashboard account categories and how they help, due to unclear terminology and missing context.",
        "Confusion surrounding the action-needed reminder.",
      ],
    },
    after: {
      src: `${IMG}/dashboard-after.png`,
      alt: "Dashboard after testing",
      notes: [
        "Added descriptions to the dashboard account categories so users understood what it was monitoring and why it mattered.",
        "Replaced the action needed section, with different scam warnings detected from different parts of the platform.",
      ],
    },
  },
  {
    title: "Chatbot",
    before: {
      src: `${IMG}/chatbot-before.png`,
      alt: "Recovery chatbot before testing",
      notes: [
        "In the group discussion, there was a shared view that the platform felt too broad and should be more tailored to immigrants.",
      ],
    },
    after: {
      src: `${IMG}/chatbot-after.png`,
      alt: "Recovery chatbot after testing, with a language selector",
      notes: [
        "Added a language translator to the chatbot. We recognized that language was a major barrier for immigrants/newcomers.",
      ],
    },
  },
  {
    title: "Browser Extension",
    before: {
      src: `${IMG}/extension-before.png`,
      alt: "Scam Inspector browser extension before testing",
      notes: [
        "Participants initially struggled to figure out how to start the browser scam extension and didn't realize the job posting had already been reported earlier in the flow.",
      ],
    },
    after: {
      src: `${IMG}/extension-after.png`,
      alt: "Scam Inspector browser extension after testing",
      notes: [
        "Added more UI elements to make the interface feel clearer and easier to use.",
        "We made the “Report Job Posting” button more obvious within the extension and added clearer confirmation at the end of the flow so users understood their report was submitted.",
      ],
    },
  },
];

function H({ className = "", children }: { className?: string; children: ReactNode }) {
  return <Heading className={`text-[23px]! text-[#323232]! min-[810px]:text-[25px]! ${className}`}>{children}</Heading>;
}

function B({ className = "", children }: { className?: string; children: ReactNode }) {
  return <Body className={`max-w-[704px] min-[810px]:text-[17px]! ${className}`}>{children}</Body>;
}

function Bold({ children }: { children: ReactNode }) {
  return <strong className="font-bold text-[#3b3b3b]">{children}</strong>;
}

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="mt-[8px] block text-[12px] text-[#115e34] underline">
      {children}
    </a>
  );
}

/** One SafeGuard feature: a short description next to its timeline and video. */
function Feature({
  title,
  description,
  timeline,
  timelineAlt,
  video,
  reverse = false,
}: {
  title: string;
  description: string;
  timeline: string;
  timelineAlt: string;
  video: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-[24px] min-[810px]:items-center min-[810px]:justify-between min-[810px]:gap-[25px] ${
        reverse ? "min-[810px]:flex-row-reverse" : "min-[810px]:flex-row"
      }`}
    >
      <div className="min-[810px]:mt-[105px] min-[810px]:max-w-[303px] min-[810px]:flex-1">
        <h3 className="font-dm-sans text-[20.13px] leading-[1.2] text-[#323232]">{title}</h3>
        <p className="mt-[9px] font-dm-sans text-[17px] leading-[1.2] text-[#626262]">{description}</p>
      </div>
      <div className="w-full min-[810px]:max-w-[550px] min-[810px]:flex-[1.8]">
        <img src={timeline} alt={timelineAlt} className="w-full" />
        <div className="mt-[25px] aspect-[550/396] overflow-hidden rounded-[6px]">
          <AutoplayVideo src={video} />
        </div>
      </div>
    </div>
  );
}

export default function SafeGuardCaseStudy() {
  return (
    <PageFrame>
      <CaseStudyLayout title={TITLE} sections={sections} theme={{ accent: "#1a5400", bubble: "#e3f5cf" }}>
        {/* Hero */}
        <div className="relative overflow-hidden rounded-[10px]">
          <img
            src={`${IMG}/hero.png`}
            alt="SafeGuard screens: dashboard, recovery assistant, scam inspector and language picker"
            className="aspect-[878/465] w-full object-cover"
          />
          <HeroButton href={PROTOTYPE_HREF} color="#1d4a0b">
            View Prototype
          </HeroButton>
        </div>
        <MetaGrid
          items={[
            { label: "Role", values: ["Project Manager", "UX Researcher", "UI/UX Designer"] },
            { label: "Duration", values: ["4 months"] },
            { label: "Tools", values: ["Figma"] },
            { label: "Team", values: ["Francine Paguio", "Ken Piquero", "Hayat Galbete", "Mohriz Abbassi"] },
          ]}
        />

        <Section id="project-overview" className="mt-[100px] min-[1200px]:mt-[110px]">
          <Kicker>Overview</Kicker>
          <H className="mt-[30px]">Red thread innovation (RTI) pitch challenge</H>
          <B className="mt-[30px]">
            Our team took on the first problem space, protecting vulnerable users from online harm. The challenge was to
            design digital-first solutions that help vulnerable populations recognize, resist, and recover from threats
            like fraud, misinformation, and manipulative content.
          </B>
        </Section>

        <Section id="problem-space" className="mt-[100px] min-[1200px]:mt-[117px]">
          <Kicker>Problem Space</Kicker>
          <H className="mt-[28px]">Immigrants/newcomers experiencing online job scams</H>
          <B className="mt-[37px]">
            With the economy struggling and unemployment rising, more people, <Bold>especially newcomers</Bold>, are
            growing desperate for jobs. That desperation has made the job search a vulnerable process, and that
            vulnerability is being exploited.
          </B>
          <div className="mt-[56px] grid grid-cols-1 gap-[24px] min-[810px]:grid-cols-3 min-[810px]:gap-[16px] min-[1200px]:mt-[81px] min-[1200px]:gap-[30px]">
            <StatCard figure="73%">
              of adults report experiencing some form of online scam or attack.
              <Source href="https://www.pewresearch.org/internet/2025/07/31/online-scams-and-attacks-in-america-today/">
                – (Pew Research Center, 2025)
              </Source>
            </StatCard>
            <StatCard
              figure={
                <svg aria-hidden="true" viewBox="0 0 40 36" className="h-[36px] w-[40px]" fill="none" stroke="#223138" strokeWidth="3.4">
                  <path d="M22 26H5a2.5 2.5 0 0 1-2.5-2.5v-17A2.5 2.5 0 0 1 5 4h30a2.5 2.5 0 0 1 2.5 2.5V20" strokeLinejoin="round" />
                  <circle cx="20" cy="15" r="3.2" fill="#223138" stroke="none" />
                  <circle cx="10" cy="15" r="1.6" fill="#223138" stroke="none" />
                  <path d="M31 34V22m-5.5 5.5L31 22l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            >
              Job scam losses grew from <strong className="font-mackinac-bold">$90 million</strong> in 2020 to over{" "}
              <strong className="font-mackinac-bold">$501 million</strong> by 2024.
              <Source href="https://www.ftc.gov/news-events/news/press-releases/2025/03/new-ftc-data-show-big-jump-reported-losses-fraud-125-billion-2024">
                – (Federal Trade Commission, 2024)
              </Source>
            </StatCard>
            <StatCard
              figure={
                <svg aria-hidden="true" viewBox="0 0 36.73 36.73" className="h-[37px] w-[37px]">
                  <path
                    fill="#223138"
                    d="M13.009 18.365c2.959 0 5.356-2.397 5.356-5.356s-2.397-5.357-5.356-5.357-5.357 2.398-5.357 5.357 2.398 5.356 5.357 5.356Zm16.834-2.678a4.209 4.209 0 1 1-8.417 0 4.209 4.209 0 0 1 8.417 0ZM13.009 19.895c2.091 0 5.496.652 7.729 1.948.912.928 1.453 1.941 1.453 2.95v4.285H3.061v-4.285c0-3.257 6.627-4.898 9.948-4.898Zm20.66 9.183h-9.948v-4.285c0-1.084-.391-2.082-1.012-2.972 1.179-.263 2.34-.395 3.226-.395 2.853 0 7.734 1.367 7.734 4.081Z"
                  />
                </svg>
              }
            >
              <strong className="font-mackinac-bold">9 in 10</strong> new Canadians surveyed said they are worried about
              financial fraud.
              <Source href="https://stories.td.com/ca/en/article/fraud-new-to-canada">– (TD Survey, 2024)</Source>
            </StatCard>
          </div>
          <blockquote className="mt-[60px] flex items-center gap-[30px] bg-[#fafafa] px-[40px] py-[31px] min-[1200px]:mt-[117px] min-[1200px]:gap-[64px]">
            <span aria-hidden="true" className="h-[72px] w-[8px] shrink-0 bg-[#125e35]" />
            <p className="max-w-[680px] font-dm-sans text-[17px] leading-[1.45] text-[#323232]">
              &quot;<strong className="font-bold italic">HMW</strong> protect job seekers, especially newcomers/immigrants
              from exploitation during periods of economic vulnerability?
            </p>
          </blockquote>
        </Section>

        <Section id="the-solution" className="mt-[100px] min-[1200px]:mt-[118px]">
          <Kicker center>Solution</Kicker>
          <H className="mt-[30px] text-center">SafeGuard: A Real-Time Job Scam Detection and Recovery Platform</H>
          <div className="mt-[40px] flex flex-col gap-[80px] min-[810px]:gap-[84px] min-[1200px]:mt-[30px]">
            <Feature
              title="Scam Inspector"
              description="A browser extension to detect and report scams in real time as you browse through job applications."
              timeline={`${IMG}/timeline-prevention.png`}
              timelineAlt="Timeline: Prevention"
              video={`${IMG}/scam-inspector.mp4`}
            />
            <Feature
              reverse
              title="Chatbot"
              description="Real-time guidance and support in multiple languages catered towards immigrants/newcomers."
              timeline={`${IMG}/timeline-mitigation.png`}
              timelineAlt="Timeline: Mitigation"
              video={`${IMG}/chatbot.mp4`}
            />
            <Feature
              title="Chatbot Summary"
              description="Every conversation is summarized and recovery steps for users to refer back to."
              timeline={`${IMG}/timeline-mitigation.png`}
              timelineAlt="Timeline: Mitigation"
              video={`${IMG}/chatbot-summary.mp4`}
            />

            {/* Dashboard: laptop mock-up with a card over it */}
            <div className="flex flex-col gap-[24px] min-[810px]:flex-row min-[810px]:items-center min-[810px]:gap-[25px]">
              <div className="w-full min-[810px]:max-w-[631px] min-[810px]:flex-[2.6]">
                <img src={`${IMG}/timeline-mitigation.png`} alt="Timeline: Mitigation" className="w-full" />
                <div className="relative mt-[8px] aspect-[631/475]">
                  <img
                    src={`${IMG}/dashboard-screen.png`}
                    alt=""
                    className="absolute left-[15.4%] top-[7.6%] w-[73.2%]"
                  />
                  <img
                    src={`${IMG}/dashboard-laptop.png`}
                    alt="SafeGuard dashboard on a laptop"
                    className="absolute left-[4.4%] top-0 w-[94.9%]"
                  />
                  <img
                    src={`${IMG}/dashboard-card.png`}
                    alt="“Monitor your shared information” card from the dashboard"
                    className="absolute left-0 top-[49%] w-[68%] rounded-[7px] shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
                  />
                </div>
              </div>
              <div className="min-[810px]:max-w-[217px] min-[810px]:flex-1">
                <h3 className="font-dm-sans text-[20.13px] leading-[1.2] text-[#323232]">Dashboard</h3>
                <p className="mt-[9px] font-dm-sans text-[17px] leading-[1.2] text-[#626262]">
                  A comprehensive view and real-time security alerts all in one place
                </p>
              </div>
            </div>

            <Feature
              title="Community Page"
              description="Users can share their job scam experiences and be informed of new threats."
              timeline={`${IMG}/timeline-recovery.png`}
              timelineAlt="Timeline: Recovery"
              video={`${IMG}/community.mp4`}
            />
          </div>
        </Section>

        <Section id="problem-space-define" className="mt-[100px] min-[1200px]:mt-[118px]">
          <Kicker>Deciding on a problem space</Kicker>
          <H className="mt-[28px]">Why employment scams &amp; immigrants/newcomers?</H>
          <B className="mt-[37px]">
            To create a deeper narrative for our problem space, each team member researched one problem space and the
            vulnerable demographic it affects. To choose our final topic, I built a decision matrix based on the key
            problem space requirements outlined in the brief, giving the most weight to whether the topic addressed an
            underserved market.
          </B>
          <figure className="mt-[48px] max-w-[822px] min-[1200px]:mt-[89px]">
            <ExpandableImage
              src={`${IMG}/decision-matrix.png`}
              alt="Decision matrix scoring eight potential topics; employment scams scored highest"
              className="overflow-hidden rounded-[6px] border border-[#f1e6d9] bg-[#fff9f2]"
              imgClassName="aspect-[822/460] object-cover"
            />
            <figcaption className="mt-[22px] font-dm-sans text-[17px] leading-[1.45] text-[#626262]">
              Decision Matrix &amp; other potential topics.
            </figcaption>
          </figure>
        </Section>

        <Section id="market-gaps" className="mt-[100px] min-[1200px]:mt-[117px]">
          <Kicker>Market gaps</Kicker>
          <H className="mt-[28px]">What’s missing?</H>
          <B className="mt-[37px]">
            Our competitive analysis revealed three key gaps in the market. Most existing solutions are fragmented,
            failing to cover the full scam management lifecycle: prevention, mitigation, and recovery.
          </B>
          <img
            src={`${IMG}/market-gaps.svg`}
            alt="What’s missing compared with current solutions: cross-platform protection, early-stage intervention and recovery systems"
            className="mt-[42px] w-full rounded-[10px]"
          />
        </Section>

        <Section id="persona" className="mt-[100px] min-[1200px]:mt-[118px]">
          <Kicker>Persona</Kicker>
          <H className="mt-[45px]">The pressured job seeker</H>
          <div className="mt-[50px] flex flex-col gap-[24px] rounded-[10px] border border-[#e3e3e3] bg-[#f6f6f6] px-[25px] py-[30px] min-[810px]:flex-row min-[810px]:items-center min-[810px]:gap-[72px] min-[810px]:py-[37px]">
            <p className="font-helvetica text-[16px] leading-[1.6] text-[#5f6566] min-[810px]:max-w-[390px]">
              We built our narrative around Alex, an immigrant job seeker applying to dozens of jobs while under financial
              pressure.
            </p>
            <blockquote className="flex gap-[18px]">
              <span aria-hidden="true" className="w-[6px] shrink-0 bg-[#729960]" />
              <p className="font-helvetica text-[16px] leading-[1.41] text-[#484848]">
                “The hiring person just ghosted me, and I already paid for the job application. I&apos;m so stressed, and I
                don&apos;t know what to do next.”
              </p>
            </blockquote>
          </div>
          <ExpandableImage
            src={`${IMG}/persona.png`}
            alt="Persona: Alex Rodriguez, 26, newcomer to Canada and job seeker in Calgary, with goals, needs, pain points and personality"
            className="mt-[38px] overflow-hidden rounded-[10px] border border-[#e3e3e3]"
            imgClassName="object-contain"
          />
        </Section>

        <Section id="ideation" className="mt-[100px] min-[1200px]:mt-[118px]">
          <Kicker>Ideation</Kicker>
          <H className="mt-[28px]">Creating and prioritizing main features</H>
          <B className="mt-[37px]">
            We wanted to focus on features that would address both immediate scam detection and longer-term recovery
            needs. So we prioritized creating separate features that would act together as an ecosystem.
          </B>
          <ExpandableImage
            src={`${IMG}/ideation.png`}
            alt="Crazy 8s sketches from each team member, with sticky-note feedback"
            className="mt-[37px] overflow-hidden"
            imgClassName="aspect-[878/499] object-cover"
          />
        </Section>

        <Section id="testing" className="mt-[100px] min-[1200px]:mt-[117px]">
          <Kicker>Testing</Kicker>
          <H className="mt-[28px]">Developing and conducting a testing plan</H>
          <B className="mt-[37px]">
            To test our prototype, I developed combined concept and usability testing session with another team. We
            first gave a short presentation introducing our problem space, our solution, and the main features of the
            prototype so participants could understand the purpose of the app.
          </B>
          <div className="mt-[48px] min-[1200px]:mt-[100px]">
            <ImageTabs
              tabs={[
                {
                  label: "Concept & Usability Testing Session",
                  src: `${IMG}/testing-session.png`,
                  alt: "Concept and usability testing questions with one participant’s answers",
                },
                {
                  label: "Group Discussion",
                  src: `${IMG}/testing-discussion.png`,
                  alt: "Sticky notes from the group discussion, grouped by prototype",
                },
              ]}
            />
          </div>

          <div className="mt-[100px] min-[1200px]:mt-[111px]">
            <Kicker>Changes</Kicker>
            <H className="mt-[28px]">The solution needed to be more catered to immigrants/newcomers</H>
            <div className="mt-[43px]">
              <BeforeAfterCarousel slides={slides} />
            </div>
          </div>
        </Section>

        <Section id="lessons-learned" className="mt-[100px] min-[1200px]:mt-[111px]">
          <Kicker center>Lessons Learned</Kicker>
          <div className="mx-auto mt-[48px] flex max-w-[664px] flex-col gap-[40px] min-[1200px]:mt-[74px]">
            <LessonCard number={1} title="Problem-Solution Framing:">
              I’ve worked on similar projects before, but having to present a pitch forced me to get intentional about
              the narrative, and it pushed me to see how the problem, audience, and solution all work together.
            </LessonCard>
            <LessonCard number={2} title="Project Management:">
              Managing this project helped me develop a much better view of the &quot;bigger picture&quot;. I realized my
              biggest role was maintaining the connective link across everything. From keeping our narrative unified and
              assigning tasks based on what teammates do best to filtering feedback from coaches, profs, and peers.
            </LessonCard>
          </div>
        </Section>
      </CaseStudyLayout>
    </PageFrame>
  );
}
