import { Link } from "react-router";
import { motion } from "motion/react";
import { DesignHeaderNav } from "@/app/components/DesignHeaderNav";
import imgGotham from "@/assets/home/gotham.png";
import imgFlapper from "@/assets/home/flapper.png";
import imgMuseum from "@/assets/home/museum.png";

/** Muted gray-blue frame + soft lift shadow (bottom-right), per home reference */
const HOME_FRAME =
  "relative overflow-hidden border-[12px] border-[#BCC8D6] border-solid shadow-[10px_14px_28px_rgba(0,0,0,0.18),14px_20px_40px_rgba(0,0,0,0.12)] box-border";

/** Spread: white interior (no cream gutters); 10px blue-gray frame */
const HOME_FRAME_SPREAD =
  "relative overflow-hidden border-[10px] border-[#BCC8D6] border-solid shadow-[10px_14px_28px_rgba(0,0,0,0.18),14px_20px_40px_rgba(0,0,0,0.12)] box-border bg-white";

export default function HomePage() {
  return (
    <motion.div
      className="bg-[#f9f3e7] relative size-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute left-[338px] top-[175px] h-[656px] w-[1052px] z-10 pointer-events-none">
        <div className="absolute inset-0 origin-center scale-[1.3]">
          <Link
            to="/work"
            aria-label="View work — Gotham type specimen poster"
            className="pointer-events-auto absolute z-[1] flex h-[383.731px] items-center justify-center left-[68px] top-[135.65px] w-[334.582px] cursor-pointer rounded-sm outline-none no-underline transition-opacity hover:opacity-95 focus-visible:ring-2 focus-visible:ring-[#113967] focus-visible:ring-offset-2"
            style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}
          >
            <div className="flex-none rotate-[-15deg]">
              <div className={`${HOME_FRAME} h-[321.458px] w-[239.726px] bg-[#f9f3e7]`}>
                <img src={imgGotham} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover" draggable={false} />
              </div>
            </div>
          </Link>
          <Link
            to="/work"
            aria-label="View work — editorial still life"
            className="pointer-events-auto absolute z-[1] flex h-[411.345px] items-center justify-center left-[610.66px] top-[128.74px] w-[373.358px] cursor-pointer rounded-sm outline-none no-underline transition-opacity hover:opacity-95 focus-visible:ring-2 focus-visible:ring-[#113967] focus-visible:ring-offset-2"
            style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}
          >
            <div className="flex-none rotate-[15deg]">
              <div className={`${HOME_FRAME} h-[321.458px] w-[239.726px] bg-[#f9f3e7]`}>
                <img src={imgFlapper} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover" draggable={false} />
              </div>
            </div>
          </Link>
          <Link
            to="/work"
            aria-label="View work — Lucy McRae portfolio layout"
            className="pointer-events-auto absolute z-10 flex h-[314.912px] items-center justify-center left-[314px] top-[196px] w-[423.446px] cursor-pointer rounded-sm outline-none no-underline transition-opacity hover:opacity-95 focus-visible:ring-2 focus-visible:ring-[#113967] focus-visible:ring-offset-2"
            style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}
          >
            <div className="flex-none rotate-[-2deg]">
              <div className={`${HOME_FRAME_SPREAD} h-[293.778px] w-[408.522px]`}>
                <img src={imgMuseum} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-contain object-center" draggable={false} />
              </div>
            </div>
          </Link>
        </div>
      </div>

      <DesignHeaderNav homeAriaCurrent />
    </motion.div>
  );
}
