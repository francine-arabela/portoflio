/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import Header from "./Header";
import SiteFooter from "./SiteFooter";

/* The page shell shared by every page on francine.design. On desktop
   (≥1200px) the white page sits inside a dark frame with a 30px margin and
   its bottom-right corner is folded over; the postcard in the footer hangs
   over its bottom edge. On tablet and phone the page fills the screen. */
export default function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-clip bg-white min-[1200px]:bg-frame-bg min-[1200px]:pt-[30px]">
      <div className="relative bg-white pb-[110px] pt-[30px] min-[810px]:pb-[200px] min-[1200px]:mx-[30px] min-[1200px]:pb-[435px] min-[1200px]:pt-0">
        <Header />
        <main>{children}</main>
        <img
          src="/framer/page-fold.svg"
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 right-0 h-[73px] w-[73px]"
        />
      </div>
      <SiteFooter overlap />
    </div>
  );
}
