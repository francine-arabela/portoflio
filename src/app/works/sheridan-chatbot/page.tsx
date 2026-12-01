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
  StatePill,
  Strong,
} from "@/components/case-study/blocks";
import { AccordionItem, AutoplayVideo, ExpandableImage } from "@/components/case-study/interactive";

export const metadata: Metadata = {
  title: "Improving Sheridan’s student chatbot | Francine Paguio",
  description:
    "Case study: improving Sheridan’s student chatbot during its transition to ServiceNow, so answers are clearer, more accurate and easier to find.",
};

/* Case study 1 from francine.design (/casestudy-1). */

const TITLE = "Improving Sheridan’s student chatbot";
const IMG = "/framer/chatbot";

const sections = [
  { id: "project-overview", label: "Overview" },
  { id: "problem-space", label: "Problem" },
  { id: "main-problem-areas", label: "Main Insights" },
  { id: "key-improvements", label: "Key Improvements" },
  { id: "process", label: "Process" },
  { id: "lessons-learned", label: "Lessons Learned" },
  { id: "next-steps", label: "Next Steps" },
];

const insights: { title: string; quote: ReactNode; citation?: string; italic?: boolean }[] = [
  {
    title: "Information gaps in topic coverage causing important prompts being left unanswered.",
    quote: (
      <>
        <em>&quot;I lost my semester fees through an online scam, and I need financial aid”</em> (left unanswered).
      </>
    ),
    citation: "Student query log",
  },
  {
    title: "Some existing topics overlapped, competing for the same questions.",
    quote: (
      <em>
        Mental health support topics were combined as one answer even though international, domestic and general
        counselling were separate resources.
      </em>
    ),
  },
  {
    title: "Some topics weren't being triggered properly by student phrasing.",
    quote: <em>Many students were asking for graduation letters but phrased it as a completion letter and were left unanswered.</em>,
    citation: "Student query logs",
  },
  {
    title: "There is no fallback message or response for time sensitive related topics.",
    quote: (
      <>
        <em>“I never got my class schedule and no emails, no communication at all”</em> (left unanswered).
      </>
    ),
    citation: "Student query log",
  },
  {
    title:
      "There is a general misunderstanding among students regarding the chatbot’s functionality which can lead to more frustration.",
    quote: <em>Current chatbot provided no context on how to prompt.</em>,
  },
];

const newTopics = [
  "Obtaining Log In Details",
  "Leave of Absence",
  "Emergency Fund",
  "How do I receive my scholarship",
  "Receiving Diploma",
  "Failed Course",
  "Application Assistance",
  "Student Advisement",
];

const learning = [
  {
    title: "Competitive Analysis",
    body: "We went through chatbots across various industries (including school platforms) to understand common patterns and potential pain points.",
    insight: "Helped us understand real time chatbot interactions and gave us a benchmark before designing.",
  },
  {
    title: "Google Certificate",
    body: "Gained a foundational understanding of industry standard chatbot principles things like persona, tone, error handling, and conversational flow structure.",
    insight: "This gave our team a shared vocabulary and framework to design from.",
  },
  {
    title: "ServiceNow for chatbots",
    body: "During the time, the chatbot was transitioning to a new software. Our team learned about specific technicalities of the virtual agent on the platform.",
    insight: "Helped us connect the design principles we'd learned to what was actually possible to build on the platform.",
  },
];

const testingFactors = [
  "Prompting with informal language and with different student phrasing",
  "Accuracy of responses to common and high traffic student questions",
  "Tone and clarity of messages",
  "How well student intents were detected and routed",
];

const flowInsights = [
  {
    title: "Tedious Sign-in Form",
    issue: "Many students found the mandatory sign-in form tedious because it had too many input fields (based on a survey).",
  },
  {
    title: "Students Abandoning The Chat",
    issue:
      "By reviewing past student queries and conducting general chatbot testing, we found that many students abandoned the conversation when the chatbot failed to fully answer their question due to misinterpreting the query, activating the wrong topic, or having no relevant topic at all.",
  },
  {
    title: "Tedious Feedback Form",
    issue:
      "Like the sign-in form, the feedback form had too many required fields, causing many users to abandon it before submitting useful feedback.",
  },
];

const kpis = [
  { title: "Chatbot resolution rate", body: "How often the chatbot answers questions without needing a live agent" },
  { title: "Conversation drop-off rate", body: "Where students leave the conversation" },
  { title: "Conversation completion rate", body: "Whether students reach the end of a chat flow" },
  { title: "Topic usage", body: "Which topics students use most and least" },
];

function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="font-dm-sans text-[19px] font-medium leading-[1.2] text-[#626262]">{children}</h3>;
}

function BeforeAfterPair({
  before,
  after,
  width,
}: {
  before: { text: ReactNode; src: string; alt: string };
  after: { text: ReactNode; src: string; alt: string };
  width: string;
}) {
  const column = (side: typeof before, label: string, isAfter: boolean) => (
    <div className={`w-full ${width}`}>
      <StatePill state={label} after={isAfter} />
      <p className="mt-[24px] font-dm-sans text-[16px] leading-[1.3] tracking-[-0.2px] text-[#626262] min-[810px]:min-h-[83px]">
        {side.text}
      </p>
      <div className="mt-[24px] flex h-[360px] items-center justify-center overflow-hidden rounded-[12px] border border-[#dcdcdc] bg-white min-[810px]:mt-[45px]">
        <img src={side.src} alt={side.alt} className="h-full w-full object-contain" />
      </div>
    </div>
  );
  return (
    <div className="mt-[32px] flex flex-col gap-[56px] min-[810px]:flex-row min-[810px]:justify-between min-[810px]:gap-[40px]">
      {column(before, "Before", false)}
      {column(after, "After", true)}
    </div>
  );
}

export default function SheridanChatbotCaseStudy() {
  return (
    <PageFrame>
      <CaseStudyLayout title={TITLE} sections={sections} theme={{ accent: "#003767", bubble: "#cce7ff" }}>
        {/* Hero */}
        <div className="relative aspect-[878/527] overflow-hidden rounded-[10px] border border-[#d9d9d9]">
          <AutoplayVideo src={`${IMG}/hero.mp4`} />
          <HeroButton href="https://sheridancollege.service-now.com/csm" color="#1f4469">
            View Chatbot
          </HeroButton>
        </div>
        <MetaGrid
          items={[
            { label: "Role", values: ["UX Researcher", "Content Designer", "Platform Associate"] },
            { label: "Duration", values: ["4 months"] },
            { label: "Tools", values: ["Figma", "ServiceNow", "Comm100"] },
            { label: "Team", values: ["Me!", "Farwa Babar", "Christopher Kovacs"] },
          ]}
        />

        <Section id="project-overview" className="mt-[110px] min-[1200px]:mt-[118px]">
          <Kicker>Overview</Kicker>
          <Heading className="mt-[23px]">Chatbot Improvement for easier student information access</Heading>
          <Body className="mt-[24px] max-w-[618px]">
            Every semester, thousands of students rely on the student chatbot for important school information. We
            focused on making answers clearer, more accurate, and easier to find for the upcoming school semester.
          </Body>
        </Section>

        <Section id="problem-space" className="mt-[100px] min-[1200px]:mt-[182px]">
          <Kicker>Problem</Kicker>
          <Heading className="mt-[26px]">Student questions were left unanswered</Heading>
          <Body className="mt-[24px] max-w-[668px]">
            By reviewing past student logs and testing, my teammate and I identified 5 core areas for improvement, based
            on common student frustrations and frequently unanswered high-traffic questions.
          </Body>
          <figure className="mx-auto mt-[40px] max-w-[584px] min-[1200px]:mt-[82px]">
            <div className="rounded-[12px] border border-[#e6e6e6] bg-[#fffdfd] px-[8%] py-[21px]">
              <img
                src={`${IMG}/comm100-unanswered.png`}
                alt="A student asks “Where can I see my grades?” and the old chatbot answers “Sorry, I am not sure what you meant by that.”"
                className="w-full"
              />
            </div>
            <figcaption className="mx-auto mt-[22px] max-w-[457px] font-dm-sans text-[15px] leading-[1.45] text-[#9c9c9c] min-[1200px]:text-[16.6px]">
              Student fails to receive an answer from the previous comm100 chatbot interface.
            </figcaption>
          </figure>
        </Section>

        <Section id="main-problem-areas" className="mt-[100px] min-[1200px]:mt-[254px]">
          <Heading>Main research insights: 5 key pain point themes</Heading>
          <ol className="mt-[40px] grid grid-cols-1 gap-[30px] min-[810px]:grid-cols-2 min-[810px]:gap-x-[48px] min-[810px]:gap-y-[39px] min-[1200px]:mt-[56px]">
            {insights.map((item, i) => (
              <li
                key={item.title}
                className="rounded-[11px] border border-[#e3e3e3] bg-[#fbfbfb] px-[17px] pb-[16px] pt-[16px] min-[810px]:last:max-w-[384px]"
              >
                <div className="flex gap-[22px] font-dm-sans text-[14.8px] font-bold leading-[1.5] text-[#707070]">
                  <span className="font-medium text-[#3b3b3b]">{String(i + 1).padStart(2, "0")}</span>
                  <p className="max-w-[271px]">{item.title}</p>
                </div>
                <blockquote className="mt-[22px] border-l-[3px] border-(--cs-accent) pl-[24px] font-dm-sans text-[14.8px] leading-[1.5] tracking-[-0.02em] text-[#626262]">
                  <p className="max-w-[304px]">{item.quote}</p>
                  {item.citation ? (
                    <footer className="mt-[10px] text-[11.15px] italic text-[#707070]">— {item.citation}</footer>
                  ) : null}
                </blockquote>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="key-improvements" className="mt-[100px] min-[1200px]:mt-[180px]">
          <Kicker center>Solution</Kicker>
          <h3 className="mt-[49px] font-dm-sans text-[20px] font-medium leading-[1.2] text-[#626262]">Results</h3>
          <div className="mt-[45px] grid grid-cols-1 gap-[20px] min-[810px]:grid-cols-2 min-[810px]:[&>:last-child]:col-span-2 min-[1200px]:grid-cols-3 min-[1200px]:gap-[30px] min-[1200px]:[&>:last-child]:col-span-1">
            <StatCard figure="8">
              <strong className="font-bold">New conversation topics</strong> launched covering previously unmet student
              needs.
            </StatCard>
            <StatCard figure="40+">
              <strong className="font-bold">Conversation topics improved</strong> with clearer, research-backed answers.
            </StatCard>
            <StatCard figure="150+">
              <strong className="font-bold">Conversation topics tested and enhanced</strong> with concise, empathetic
              language, hierarchy, and personalization.
            </StatCard>
          </div>

          <div className="mt-[100px] min-[1200px]:mt-[180px]">
            <SubHeading>Shortened sign-in process</SubHeading>
            <BeforeAfterPair
              width="min-[810px]:max-w-[339px]"
              before={{
                text: "Students had to fill in a sign-in form first. It was tedious, and they didn’t understand how their information would be used.",
                src: `${IMG}/signin-before.png`,
                alt: "The old chatbot sign-in form asking for name, student status, citizenship and email",
              }}
              after={{
                text: "Single sign-on (SSO) replaced the manual form, and a linked chatbot guide I wrote and proposed shows students how to ask questions.",
                src: `${IMG}/signin-after.png`,
                alt: "The new chatbot welcome, with tips on keeping questions short and direct",
              }}
            />
          </div>

          <div className="mt-[100px] flex flex-col gap-[40px] min-[810px]:flex-row min-[810px]:justify-between min-[1200px]:mt-[180px] min-[1200px]:pr-[88px]">
            <div className="min-[810px]:max-w-[386px]">
              <SubHeading>Increasing conversation matches with student phrasing</SubHeading>
              <Body className="mt-[30px] min-[1200px]:mt-[41px]">
                Added more diverse phrasing (utterances) based on actual student quotes. This triggered more relevant
                conversation topics based on how students actually phrase their queries.
              </Body>
            </div>
            <img
              src={`${IMG}/phrasing.png`}
              alt="The chatbot answering “i need my completion letter” with the Level Completion Letters article"
              className="w-full max-w-[352px] self-center rounded-[12px] border border-[#dcdcdc] min-[810px]:w-[45%] min-[810px]:self-start"
            />
          </div>

          <div className="mt-[100px] min-[1200px]:mt-[180px]">
            <SubHeading>Shortened ending message</SubHeading>
            <BeforeAfterPair
              width="min-[810px]:max-w-[389px]"
              before={{
                text: "Mandatory input fields stopped students from giving feedback.",
                src: `${IMG}/ending-before.png`,
                alt: "The old feedback form with a mandatory star rating and comments",
              }}
              after={{
                text: "A shorter ending message, tailored for prospective students, enrolled students and staff. (The new feedback system wasn’t fully implemented.)",
                src: `${IMG}/ending-after.png`,
                alt: "The new, shorter ending message in the Ask Bruno chatbot",
              }}
            />
          </div>

          <div className="mx-auto mt-[100px] max-w-[627px] min-[1200px]:mt-[180px]">
            <Heading as="h3" className="text-center">
              Added Needed Conversation Topics
            </Heading>
            <Body className="mt-[30px] min-[1200px]:mt-[42px]">
              My teamate and I identified <Strong>8 topics</Strong> that needed to be added to the chatbot based on
              high-traffic conversations that didn&apos;t receive an answer.
            </Body>
          </div>
          <ul className="mx-auto mt-[60px] grid max-w-[566px] grid-cols-2 gap-[10px] min-[810px]:grid-cols-4 min-[810px]:gap-x-[8px] min-[810px]:gap-y-[35px] min-[1200px]:mt-[110px]">
            {newTopics.map((topic, i) => (
              <li
                key={topic}
                className={`relative aspect-[135/140] bg-[#cfe6fd] px-[18%] pt-[17%] font-inter [clip-path:polygon(0_0,100%_0,100%_78%,78%_100%,0_100%)] text-[13.9px] font-semibold leading-[1.2] text-[#626262] ${
                  i >= 4 ? "min-[810px]:translate-x-[6px]" : ""
                }`}
              >
                {topic}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 h-[22%] w-[22%] bg-[#0b6fd1] [clip-path:polygon(0_0,100%_0,0_100%)]"
                />
              </li>
            ))}
          </ul>
        </Section>

        <Section id="process" className="mt-[100px] min-[1200px]:mt-[120px]">
          <Kicker center>Process</Kicker>
          <Heading className="mt-[60px] min-[1200px]:mt-[91px]">Learning about conversational design</Heading>
          <Body className="mt-[30px] max-w-[667px] min-[1200px]:mt-[35px]">
            This was my first time working with a chatbot, and I wanted to understand the space and existing industry
            standards before starting our own process.
          </Body>
          <div className="mx-auto mt-[48px] grid max-w-[829px] grid-cols-1 justify-items-center gap-[24px] min-[810px]:grid-cols-3 min-[810px]:gap-[16px] min-[1200px]:mt-[75px] min-[1200px]:gap-[22px]">
            {learning.map((card) => (
              <div
                key={card.title}
                className="flex w-full max-w-[262px] flex-col justify-center rounded-[9px] border border-[#e3e3e3] bg-[#fafafa] px-[20px] py-[40px] font-dm-sans text-[12.76px] leading-[1.45] text-[#707070] min-[810px]:min-h-[287px]"
              >
                <p className="font-semibold">{card.title}</p>
                <p className="mt-[20px]">{card.body}</p>
                <p className="mt-[18px]">
                  <strong className="font-semibold">Insight:</strong> {card.insight}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-[100px] min-[1200px]:mt-[237px]">
            <Heading as="h3" className="font-normal! text-[#3b3b3b]!">
              Chatbot testing with real student queries
            </Heading>
            <Body className="mt-[30px] max-w-[688px] min-[1200px]:mt-[36px]">
              I focused our chatbot testing on conversation flow by looking through <Strong>real student queries</Strong>{" "}
              from chatbot logs, especially those in trending and high-traffic topics. I tested based on these factors:
            </Body>
            <ul className="mx-auto mt-[48px] grid max-w-[536px] grid-cols-1 justify-items-center gap-[18px] min-[500px]:grid-cols-2 min-[1200px]:mt-[64px] min-[1200px]:gap-y-[30px]">
              {testingFactors.map((factor) => (
                <li
                  key={factor}
                  className="flex h-[181px] w-full max-w-[259px] items-center justify-center rounded-[12px] border border-[#e3e3e3] bg-[#fafafa] px-[30px] text-center font-dm-sans text-[17.6px] leading-[1.45] text-[#626262]"
                >
                  {factor}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-[100px] min-[1200px]:mt-[125px]">
            <Heading as="h3" className="font-normal! text-[#3b3b3b]! min-[1200px]:text-[23.8px]!">
              Identifying student conversation drop-off points
            </Heading>
            <Body className="mt-[30px] max-w-[707px] min-[1200px]:mt-[38px]">
              Using real student query logs, I identified the main stages of the chatbot user flow. One of the most common
              friction points was the chatbot providing <Strong>incorrect answers</Strong>, which caused students to exit
              the chat before finding a resolution.
            </Body>
            <ExpandableImage
              src={`${IMG}/dropoff-flow.png`}
              alt="Chatbot user flow from greeting to ending, with the steps where students dropped off highlighted in red"
              className="mt-[48px] overflow-hidden rounded-[8px] border border-[#e3e3e3] bg-[#f7f7f7] min-[1200px]:mt-[111px]"
              imgClassName="object-contain"
            />
            <p className="mt-[40px] font-dm-sans text-[16.3px] leading-[1.5] tracking-[-0.02em] text-[#626262]">
              User Flow Analysis Insights
            </p>
            <div className="mt-[30px] flex max-w-[793px] flex-col gap-[40px] min-[1200px]:mt-[50px] min-[1200px]:gap-[49px]">
              {flowInsights.map((item) => (
                <AccordionItem key={item.title} title={item.title}>
                  <strong className="font-bold text-[#555]">Issue Found</strong>: {item.issue}
                </AccordionItem>
              ))}
            </div>
          </div>
        </Section>

        <Section id="lessons-learned" className="mt-[100px] min-[1200px]:mt-[150px]">
          <Kicker center>Lessons Learned</Kicker>
          <div className="mx-auto mt-[48px] flex max-w-[664px] flex-col gap-[40px] min-[1200px]:mt-[73px]">
            <LessonCard number={1} title="Conversational design:">
              It was my first time taking on a content-focused role, which helped me realize how important copy is within
              service design. I was able to focus on writing accessible copy that actually made sense and helped people.
            </LessonCard>
            <LessonCard number={2} title="Working with stakeholders:">
              As my first real-world work experience, my co-op was a huge learning curve in dealing with platform
              limitations, tight timelines, and competing team priorities. When our initial plans weren&apos;t possible, it
              was important for us adapt quickly and reprioritize scope so we could still hit the main goals for everyone
              involved.
            </LessonCard>
            <LessonCard number={3} title="Designing for my own demographic:">
              As a student myself, I could draw on firsthand experiences to identify pain points and inform design
              decisions, while also being mindful to validate my assumptions with research and balance personal
              perspective with fact.
            </LessonCard>
          </div>
        </Section>

        <Section id="next-steps" className="mt-[100px] min-[1200px]:mt-[180px]">
          <Kicker center>Next Steps</Kicker>
          <Body className="mx-auto mt-[48px] max-w-[615px] min-[1200px]:mt-[71px]">
            I’d measure the impact of the improvements and adjust based on{" "}
            <Strong>looking at several chatbot KPIs</Strong> that are already available in the platform’s analytics such
            as:
          </Body>
          <ul className="mx-auto mt-[48px] grid max-w-[522px] grid-cols-1 justify-items-center gap-[24px] min-[500px]:grid-cols-2 min-[1200px]:mt-[110px] min-[1200px]:gap-x-[30px] min-[1200px]:gap-y-[56px]">
            {kpis.map((kpi) => (
              <li
                key={kpi.title}
                className="flex w-full max-w-[246px] flex-col justify-center rounded-[11px] border border-[#e3e3e3] bg-[#fafafa] px-[32px] py-[40px] min-[810px]:h-[261px]"
              >
                <p className="font-dm-sans text-[15px] font-bold leading-[1.5] tracking-[-0.02em] text-[#707070]">{kpi.title}</p>
                <p className="mt-[8px] font-dm-sans text-[16px] leading-[1.5] tracking-[-0.02em] text-[#626262]">{kpi.body}</p>
              </li>
            ))}
          </ul>
        </Section>
      </CaseStudyLayout>
    </PageFrame>
  );
}
