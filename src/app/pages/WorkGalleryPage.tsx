import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { DesignHeaderNav } from "@/app/components/DesignHeaderNav";
import { useRef, useEffect, useState, useMemo, useCallback } from "react";
import { INSTAGRAM_URL, CONTACT_MAILTO } from "@/lib/social";
import { useArenaPortfolio } from "@/lib/useArenaPortfolio";
import {
  WORK_CAROUSEL_SLOT_COUNT,
  workCarouselSlugForSlot,
  resolveWorkCarouselUrlsFromArena,
} from "@/lib/workGrid";
import { getWorkCarouselSlotTitle } from "@/lib/workProjectCaseStudies";

/** Same titles as `/work/project/:slug` page headings */
const CAROUSEL_SLOT_TITLES = Array.from({ length: WORK_CAROUSEL_SLOT_COUNT }, (_, i) =>
  getWorkCarouselSlotTitle(i),
);

/** Target width for one carousel loop segment (historical strip length). */
const TARGET_SEGMENT_WIDTH = 2740;

/** Uniform cell; gap is derived so cells + gaps fill the segment evenly. */
const GALLERY_CELL_W = 400;
const GALLERY_CELL_H = 480;

const STRIP_HEIGHT = 656;
const STRIP_END_PAD = 32;
/** Space between bottom of visible image (object-contain) and caption */
const TITLE_BELOW_IMAGE_GAP_PX = 10;

function carouselSlotGapPx(): number {
  const n = WORK_CAROUSEL_SLOT_COUNT;
  if (n <= 1) return 0;
  const inner = TARGET_SEGMENT_WIDTH - STRIP_END_PAD - n * GALLERY_CELL_W;
  return inner / (n - 1);
}

type NaturalMap = Record<number, { w: number; h: number }>;

type LayoutItem = {
  left: number;
  top: number;
  w: number;
  h: number;
  titleTop: number;
  /** Left edge of visible image (handles object-contain letterboxing) */
  titleLeft: number;
  /** Width of visible image strip for title alignment */
  titleWidth: number;
};

function computeGalleryLayout(
  urls: Array<string | null | undefined>,
  naturals: NaturalMap,
): { items: LayoutItem[]; segmentWidth: number } {
  const w = GALLERY_CELL_W;
  const h = GALLERY_CELL_H;
  const slotGap = carouselSlotGapPx();
  const rowTop = Math.round((STRIP_HEIGHT - h) / 2);

  let x = 0;
  const items: LayoutItem[] = Array.from({ length: WORK_CAROUSEL_SLOT_COUNT }, (_, i) => {
    const url = urls[i];

    let titleLeft = x;
    let titleWidth = w;
    let titleTop = rowTop + h + TITLE_BELOW_IMAGE_GAP_PX;

    if (url && naturals[i]) {
      const n = naturals[i];
      const scale = Math.min(w / n.w, h / n.h);
      const dispW = n.w * scale;
      const dispH = n.h * scale;
      titleLeft = x + (w - dispW) / 2;
      titleWidth = dispW;
      const imageBottom = rowTop + (h - dispH) / 2 + dispH;
      titleTop = imageBottom + TITLE_BELOW_IMAGE_GAP_PX;
    }

    const item: LayoutItem = { left: x, top: rowTop, w, h, titleTop, titleLeft, titleWidth };
    x += w + slotGap;
    return item;
  });

  const n = WORK_CAROUSEL_SLOT_COUNT;
  const segmentWidth = n * GALLERY_CELL_W + Math.max(0, n - 1) * slotGap + STRIP_END_PAD;
  return { items, segmentWidth: Math.max(segmentWidth, 400) };
}

type GalleryRowProps = {
  layout: LayoutItem[];
  imageUrls: Array<string | null | undefined>;
  slotTitles: readonly string[];
  onNaturalSize: (index: number, w: number, h: number) => void;
  onSlotClick: (slotIndex: number) => void;
};

function GalleryRow({ layout, imageUrls, slotTitles, onNaturalSize, onSlotClick }: GalleryRowProps) {
  return (
    <>
    {layout.map((item, i) => (
        <p
          key={`t-${i}`}
          className="absolute m-0 max-w-none text-left font-['Sorts_Mill_Goudy',serif] text-[12px] font-normal leading-normal text-[#113967]"
          style={{ left: item.titleLeft, top: item.titleTop, width: item.titleWidth }}
        >
          {slotTitles[i] ?? ""}
        </p>
      ))}
      {layout.map((item, i) => {
        const src = imageUrls[i];
        return (
          <button
            key={`b-${i}`}
            type="button"
            title="Click to open project"
            className="absolute overflow-hidden bg-transparent cursor-pointer hover:opacity-90 transition-opacity group p-0 border-0 rounded-none text-left"
            style={{ left: item.left, top: item.top, width: item.w, height: item.h }}
            onClick={(e) => {
              e.preventDefault();
              onSlotClick(i);
            }}
          >
            {src ? (
              <img
                src={src}
                alt=""
                className="w-full h-full object-contain object-center pointer-events-none"
                draggable={false}
                onLoad={(e) =>
                  onNaturalSize(i, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)
                }
              />
            ) : null}
          </button>
        );
      })}
    </>
  );
}

export default function WorkGalleryPage() {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { blocks, loading, error } = useArenaPortfolio();

  const [naturalSizes, setNaturalSizes] = useState<NaturalMap>({});

  const urls = useMemo(
    () => resolveWorkCarouselUrlsFromArena(blocks),
    [blocks],
  );

  const urlsRef = useRef(urls);
  useEffect(() => {
    const prev = urlsRef.current;
    urlsRef.current = urls;
    setNaturalSizes((s) => {
      const next = { ...s };
      let changed = false;
      for (let i = 0; i < WORK_CAROUSEL_SLOT_COUNT; i++) {
        if (urls[i] !== prev[i]) {
          if (next[i]) {
            delete next[i];
            changed = true;
          }
        }
      }
      return changed ? next : s;
    });
  }, [urls]);

  const { items: layout, segmentWidth } = useMemo(
    () => computeGalleryLayout(urls, naturalSizes),
    [urls, naturalSizes],
  );

  const onNaturalSize = useCallback((index: number, w: number, h: number) => {
    if (!w || !h) return;
    setNaturalSizes((prev) => {
      const cur = prev[index];
      if (cur && cur.w === w && cur.h === h) return prev;
      return { ...prev, [index]: { w, h } };
    });
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const w = segmentWidth;
      const scrollLeft = container.scrollLeft;

      if (scrollLeft >= w) {
        container.scrollLeft = scrollLeft - w;
      } else if (scrollLeft <= 0) {
        container.scrollLeft = w + scrollLeft;
      }
    };

    container.addEventListener("scroll", handleScroll);
    container.scrollLeft = 1;

    return () => container.removeEventListener("scroll", handleScroll);
  }, [segmentWidth]);

  const onGallerySlotClick = useCallback(
    (slotIndex: number) => {
      const slug = workCarouselSlugForSlot(slotIndex);
      if (slug) navigate(`/work/project/${slug}`);
    },
    [navigate],
  );

  const stripWidthPx = segmentWidth * 2;

  return (
    <motion.div
      className="bg-[#f9f3e7] relative size-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {error ? (
        <p
          className="absolute top-[44px] left-[250px] right-8 z-20 font-['Castoro_Titling',serif] text-[12px] text-red-800 bg-[#f9f3e7]/95 border border-red-400/50 px-2 py-1 rounded-sm"
          role="alert"
        >
          {error}
        </p>
      ) : loading ? (
        <p className="absolute top-[44px] left-[250px] z-20 font-['Castoro_Titling',serif] text-[12px] text-[#113967]/80">
          Loading gallery…
        </p>
      ) : null}

      <div
        ref={scrollContainerRef}
        className="absolute h-[656px] left-0 top-[175px] w-full overflow-x-auto overflow-y-hidden"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <style>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        <div className="bg-white h-full relative" style={{ width: `${stripWidthPx}px` }}>
          <div className="absolute" style={{ left: 0 }}>
            <GalleryRow
              layout={layout}
              imageUrls={urls}
              slotTitles={CAROUSEL_SLOT_TITLES}
              onNaturalSize={onNaturalSize}
              onSlotClick={onGallerySlotClick}
            />
          </div>
          <div className="absolute" style={{ left: `${segmentWidth}px` }}>
            <GalleryRow
              layout={layout}
              imageUrls={urls}
              slotTitles={CAROUSEL_SLOT_TITLES}
              onNaturalSize={onNaturalSize}
              onSlotClick={onGallerySlotClick}
            />
          </div>
        </div>
      </div>

      <DesignHeaderNav second={{ to: "/about", label: "about" }} />
      <a
        href={CONTACT_MAILTO}
        aria-label="Email pboone1@vols.utk.edu"
        className="-translate-x-1/2 absolute font-['Cedarville_Cursive',cursive] leading-[normal] left-[782px] not-italic text-[#113967] text-[18pt] text-center top-[898px] w-[146px] z-10 cursor-pointer no-underline hover:opacity-80"
      >
        email
      </a>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="-translate-x-1/2 absolute font-['Cedarville_Cursive',cursive] leading-[normal] left-[928.5px] not-italic text-[#113967] text-[18pt] text-center top-[898px] w-[179px] z-10 cursor-pointer no-underline hover:opacity-80"
      >
        instagram
      </a>
    </motion.div>
  );
}
