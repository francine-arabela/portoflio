import type { CSSProperties, ReactNode } from "react";
import CaseStudyNav, { type CaseStudySection } from "./CaseStudyNav";

/* Building blocks shared by the case studies on francine.design. Each case
   study has its own accent colour (navy for the chatbot, green for SafeGuard),
   passed down as CSS variables:
     --cs-accent  kicker and label colour
     --cs-bubble  background of the numbered circles */

type Theme = { accent: string; bubble: string };

export function CaseStudyLayout({
  title,
  sections,
  theme,
  children,
}: {
  title: string;
  sections: CaseStudySection[];
  theme: Theme;
  children: ReactNode;
}) {
  const style = { "--cs-accent": theme.accent, "--cs-bubble": theme.bubble } as CSSProperties;
  return (
    <div
      style={style}
      className="mx-auto w-full max-w-[1232px] px-5 pt-[40px] min-[810px]:px-10 min-[810px]:pt-[44px] min-[1200px]:px-[30px] min-[1200px]:pt-[61px]"
    >
      <h1 className="font-mackinac text-[27px] leading-[1.2] text-[#3b3b3b] min-[810px]:text-[30px] min-[1200px]:sr-only">
        {title}
      </h1>
      <div className="mt-[48px] flex min-[810px]:mt-[90px] min-[1200px]:mt-0">
        <CaseStudyNav title={title} sections={sections} />
        <div className="min-w-0 max-w-[878px] flex-1">{children}</div>
      </div>
    </div>
  );
}

/** A section the side navigation can jump to. */
export function Section({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-[60px] ${className}`}>
      {children}
    </section>
  );
}

export function Kicker({ center = false, children }: { center?: boolean; children: ReactNode }) {
  return (
    <p
      className={`font-dm-sans text-[14.7px] uppercase leading-[1.2] text-(--cs-accent) min-[810px]:max-[1199px]:text-[13px] ${
        center ? "text-center" : ""
      }`}
    >
      {children}
    </p>
  );
}

export function Heading({
  as: Tag = "h2",
  className = "",
  children,
}: {
  as?: "h2" | "h3";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={`font-dm-sans text-[22px] font-medium leading-[1.2] text-[#626262] min-[1200px]:text-[22.5px] ${className}`}>
      {children}
    </Tag>
  );
}

export function Body({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <p
      className={`font-dm-sans text-[16px] leading-[1.5] text-[#626262] min-[810px]:text-[15px] min-[810px]:leading-[1.45] min-[1200px]:text-[16.6px] ${className}`}
    >
      {children}
    </p>
  );
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-bold text-[#555]">{children}</strong>;
}

/** Role / Duration / Tools / Team row under the hero. */
export function MetaGrid({ items }: { items: { label: string; values: string[] }[] }) {
  return (
    <dl className="mt-[18px] grid grid-cols-2 gap-x-4 gap-y-[22px] border-t border-[#d9d9d9] pt-[18px] min-[810px]:grid-cols-4 min-[810px]:gap-x-[22px]">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="font-dm-sans text-[12.97px] font-bold uppercase leading-[1.2] text-(--cs-accent)">{item.label}</dt>
          <dd className="mt-[13px] font-dm-sans text-[15.3px] leading-[1.5] text-[#707070]">
            {item.values.map((value) => (
              <span key={value} className="block">
                {value}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Pill button laid over the bottom-left of a hero image. */
export function HeroButton({ href, color, children }: { href?: string; color: string; children: ReactNode }) {
  const className =
    "absolute bottom-[16px] left-[16px] z-10 inline-flex h-[36px] items-center rounded-full px-[17px] font-inter text-[14px] font-medium text-white shadow-sm transition-transform hover:scale-[1.04]";
  if (!href) {
    return (
      <span className={className} style={{ backgroundColor: color }}>
        {children}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} style={{ backgroundColor: color }}>
      {children}
    </a>
  );
}

/** Numbered lesson card ("Lessons Learned"). */
export function LessonCard({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-[20px] rounded-[9px] border border-[#e5e5e5] bg-[#fafafa] px-[18px] py-[13px] min-[810px]:gap-[44px] min-[810px]:px-[25px]">
      <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-(--cs-bubble) font-inter text-[15.66px] text-black">
        {number}
      </span>
      <p className="font-dm-sans text-[15px] leading-[1.45] text-[#626262] min-[1200px]:text-[16.6px]">
        <strong className="font-bold text-[#555]">{title}</strong> {children}
      </p>
    </div>
  );
}

/** Light grey card with a big Mackinac number or icon and a short caption. */
export function StatCard({ figure, children }: { figure: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-[174px] items-center gap-[18px] rounded-[10px] border border-[#e3e3e3] bg-[#fafafa] px-[22px] py-[20px]">
      <div className="shrink-0 font-mackinac-bold text-[35px] font-bold leading-[1.2] text-[#171715]">{figure}</div>
      <div className="font-dm-sans text-[14px] leading-[1.2] text-[#171715]">{children}</div>
    </div>
  );
}

/** "Before" / "After" pill label. */
export function StatePill({ state, after = false }: { state: string; after?: boolean }) {
  return (
    <span
      className={`inline-flex h-[37px] items-center rounded-full px-[28px] font-dm-sans text-[16px] font-medium ${
        after ? "bg-[#013767] text-white" : "bg-[#ededed] text-[#323232]"
      }`}
    >
      {state}
    </span>
  );
}
