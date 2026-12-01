"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type ReactNode } from "react";

/* Interactive pieces of the case studies: full-size image viewer, accordion,
   tabs, the before/after carousel and videos that play while on screen. */

function ExpandIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-[14px] w-[14px]" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Image with a "View full size" button that opens it over the page. */
export function ExpandableImage({
  src,
  alt,
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <div className={`relative ${className}`}>
        <img src={src} alt={alt} className={`h-full w-full ${imgClassName}`} />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="absolute bottom-[8px] right-[8px] inline-flex items-center gap-[8px] rounded-full border border-[#e2e2e2] bg-white/90 px-[12px] py-[6px] font-dm-sans text-[13px] text-[#3b3b3b] shadow-sm backdrop-blur transition-colors hover:bg-white min-[810px]:text-[14px]"
        >
          <ExpandIcon />
          View full size
        </button>
      </div>
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          data-lenis-prevent
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/80 p-4 min-[810px]:p-10"
        >
          <img src={src} alt={alt} className="max-h-full max-w-full rounded-[6px] bg-white object-contain" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[20px] leading-none text-[#3b3b3b]"
          >
            ×
          </button>
        </div>
      ) : null}
    </>
  );
}

/** One row of an accordion: a title with a chevron that reveals its text. */
export function AccordionItem({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#a9a9a9]">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 py-[6px] text-left font-dm-sans text-[16.3px] leading-[1.5] tracking-[-0.02em] text-[#626262]"
      >
        {title}
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className={`h-[12px] w-[12px] shrink-0 text-[#3b3b3b] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="max-w-[680px] pb-[20px] pt-[4px] font-dm-sans text-[15px] leading-[1.35] text-[#626262] min-[1200px]:text-[16.3px]">
            {children}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Video that plays muted on a loop while it is on screen. */
export function AutoplayVideo({ src, poster, className = "" }: { src: string; poster?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      className={`block h-full w-full bg-[#5f6566] object-cover ${className}`}
    />
  );
}

/** Folder-style tabs, each showing one image (SafeGuard testing section). */
export function ImageTabs({ tabs }: { tabs: { label: string; src: string; alt: string }[] }) {
  const [index, setIndex] = useState(0);
  return (
    <div>
      <div role="tablist" className="flex gap-[4px]">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            role="tab"
            type="button"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
            className={`rounded-t-[12px] border border-b-0 border-[#d0d0d0] px-[10px] py-[8px] text-left font-dm-sans text-[13px] leading-[1.45] text-[#3b3b3b] min-[810px]:px-[14px] min-[810px]:text-[14.95px] ${
              i === index ? "bg-[#f6f6f6]" : "bg-[#e2e2e2] hover:bg-[#ebebeb]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <ExpandableImage
        key={tabs[index].src}
        src={tabs[index].src}
        alt={tabs[index].alt}
        className="overflow-hidden rounded-b-[10px] rounded-tr-[10px] border border-[#d0d0d0] bg-[#f6f6f6]"
        imgClassName="aspect-[878/512] object-contain"
      />
    </div>
  );
}

export type BeforeAfterSlide = {
  title: string;
  before: { src: string; alt: string; notes: string[] };
  after: { src: string; alt: string; notes: string[] };
};

function SlideSide({ label, heading, side }: { label: string; heading: string; side: BeforeAfterSlide["before"] }) {
  return (
    <div className="min-w-0 flex-1">
      <span className="inline-block rounded-[15px] bg-[#e3e3e3] px-[13px] py-[4px] font-dm-sans text-[12px] leading-[1.45] text-[#3b3b3b]">
        {label}
      </span>
      <ExpandableImage
        src={side.src}
        alt={side.alt}
        className="mt-[15px] overflow-hidden bg-white"
        imgClassName="aspect-[342/243] object-contain"
      />
      <p className="mt-[28px] font-dm-sans text-[13px] font-semibold leading-[1.45] text-[#323232]">{heading}</p>
      <ul className="mt-[17px] list-disc space-y-[0px] pl-[18px] font-dm-sans text-[13px] leading-[1.45] text-[#626262]">
        {side.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

function Slide({ slide }: { slide: BeforeAfterSlide }) {
  return (
    <div className="rounded-[10px] bg-[#f6f6f6] px-[16px] py-[32px] min-[810px]:px-[40px] min-[810px]:py-[48px]">
      <h3 className="text-center font-dm-sans text-[22px] leading-[1.45] text-[#3b3b3b]">{slide.title}</h3>
      <div className="mt-[24px] flex flex-col items-stretch gap-[20px] min-[810px]:flex-row min-[810px]:items-start min-[810px]:gap-[24px]">
        <SlideSide label="Before" heading="Feedback:" side={slide.before} />
        <span aria-hidden="true" className="self-center text-[28px] text-[#3b3b3b] min-[810px]:mt-[110px] min-[810px]:self-start">
          <span className="min-[810px]:hidden">↓</span>
          <span className="hidden min-[810px]:inline">⟶</span>
        </span>
        <SlideSide label="After" heading="Changes:" side={slide.after} />
      </div>
    </div>
  );
}

/** Before/after carousel. On phones the slides are stacked instead. */
export function BeforeAfterCarousel({ slides }: { slides: BeforeAfterSlide[] }) {
  const [index, setIndex] = useState(0);
  const go = (next: number) => setIndex((next + slides.length) % slides.length);

  return (
    <>
      {/* Phone: stacked */}
      <div className="flex flex-col gap-[24px] min-[810px]:hidden">
        {slides.map((slide) => (
          <Slide key={slide.title} slide={slide} />
        ))}
      </div>

      {/* Tablet and desktop: carousel */}
      <div className="relative hidden min-[810px]:block" aria-roledescription="carousel">
        <div className="overflow-hidden rounded-[10px]">
          <ul
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.44,0,0.56,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <li key={slide.title} className="w-full shrink-0" aria-hidden={i !== index} inert={i !== index}>
                <Slide slide={slide} />
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className={`absolute left-[14px] top-1/2 h-[37px] w-[37px] -translate-y-1/2 rounded-full bg-black/25 transition-opacity hover:bg-black/40 ${index === 0 ? "pointer-events-none opacity-0" : ""}`}
        >
          <img src="/framer/safeguard/arrow-left.svg" alt="" className="h-full w-full" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className={`absolute right-[14px] top-1/2 h-[37px] w-[37px] -translate-y-1/2 rounded-full bg-black/25 transition-opacity hover:bg-black/40 ${
            index === slides.length - 1 ? "pointer-events-none opacity-0" : ""
          }`}
        >
          <img src="/framer/safeguard/arrow-right.svg" alt="" className="h-full w-full" />
        </button>
        <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 gap-[7px] rounded-full bg-black/20 px-[10px] py-[12px]">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Show ${slide.title}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`h-[8px] w-[8px] rounded-full ${i === index ? "bg-[#3b3b3b]" : "bg-[#3b3b3b]/40"}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
