import { useEffect, useMemo } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import { motion } from "motion/react";
import { DesignHeaderNav } from "@/app/components/DesignHeaderNav";
import lemonDictionaryTextureSpread from "@/assets/work/lemon-dictionary-texture-spread.png";
import lemonLemonadeRecipePair from "@/assets/work/lemon-lemonade-recipe-pair.png";
import flapperStillLifeShoeLace from "@/assets/work/flapper-still-life-shoe-lace.png";
import flapperStillLifeGlassPearls from "@/assets/work/flapper-still-life-glass-pearls.png";
import bitebuddyMockupPhones from "@/assets/work/bitebuddy-mockup-phones.png";
import lollipopWrapperPattern from "@/assets/work/lollipop-wrapper-pattern.png";
import lollipopScalePhoto from "@/assets/work/lollipop-scale-photo.png";
import lollipopHero from "@/assets/work/lollipop-hero.png";
import remakeMagLeftSpread from "@/assets/work/remake-mag-left-spread.png";
import remakeMagTopRight from "@/assets/work/remake-mag-top-right.png";
import remakeMagGuideSpread from "@/assets/work/remake-mag-guide-spread.png";
import { INSTAGRAM_URL, CONTACT_MAILTO } from "@/lib/social";
import { useArenaPortfolio } from "@/lib/useArenaPortfolio";
import { resolveWorkCarouselUrlsFromArena, workCarouselSlotForSlug } from "@/lib/workGrid";
import { getWorkProjectCaseStudy } from "@/lib/workProjectCaseStudies";

/** Object Study Book layout (lemon) — px inside 1728×656 white band */
const DESIGN_WHITE_W = 1728;
const OS_LEFT = 111;
const OS_ROW_TOP = 110;
const OS_TITLE_TOP = 56;
const OS_HERO = 520;
const OS_HERO_GRID_GAP = 48;
const OS_GRID = 480;
const OS_GRID_TEXT_GAP = 60;
const OS_GRID_LEFT = OS_LEFT + OS_HERO + OS_HERO_GRID_GAP;
const OS_TEXT_LEFT = OS_GRID_LEFT + OS_GRID + OS_GRID_TEXT_GAP;
/** Match right margin to `OS_LEFT` so inset is equal on both sides of the white band */
const OS_TEXT_W = DESIGN_WHITE_W - OS_LEFT - OS_TEXT_LEFT;
/** Middle column: two stacked images, same total height as hero */
const OS_MID_GAP = 12;
const OS_MID_SLICE_H = (OS_HERO - OS_MID_GAP) / 2;

/** Flapper “Staged Photography” — Figma spec (1728×656 white band) */
const FL_TITLE_LEFT = 217;
const FL_TITLE_TOP = 79;
const FL_TITLE_W = 386;
const FL_TITLE_H = 52;
const FL_BODY_LEFT = 217;
const FL_BODY_TOP = 143;
const FL_BODY_W = 442;
const FL_BODY_H = 484;
/** Middle column — IMG top */
const FL_IMG1_LEFT = 766;
const FL_IMG1_TOP = 57;
const FL_IMG1_W = 229;
const FL_IMG1_H = 305;
/** Middle column — IMG bottom (1px inset vs top image per spec) */
const FL_IMG2_LEFT = 767;
const FL_IMG2_TOP = 389;
const FL_IMG2_W = 229;
const FL_IMG2_H = 220;
/** Right column — Arena / hero */
const FL_IMG3_LEFT = 1036;
const FL_IMG3_TOP = 57;
const FL_IMG3_W = 414;
const FL_IMG3_H = 552;

/** Bite Buddy — Figma spec (1728×656 white band); video container 410×445, object-cover + center = even side crop */
const BB_TITLE_LEFT = 91;
const BB_TITLE_TOP = 57;
const BB_TITLE_W = 386;
const BB_TITLE_H = 52;
const BB_VIDEO_LEFT = 91;
const BB_VIDEO_TOP = 109;
const BB_VIDEO_W = 410;
const BB_VIDEO_H = 445;
const BB_IMG_LEFT = 565;
const BB_IMG_TOP = 109;
const BB_IMG_W = 575;
const BB_IMG_H = 446;
const BB_TEXT_LEFT = 1204;
const BB_TEXT_TOP = 143;
const BB_TEXT_W = 432;
const BB_TEXT_H = 377;
const BITE_BUDDY_VIDEO_SRC = "/bitebuddy-screen-recording.mov";

/** Lollipop “Large Object Construction” — Figma spec (1728×656 white band) */
const LP_TITLE_LEFT = 158;
const LP_TITLE_TOP = 154;
const LP_TITLE_W = 386;
const LP_TITLE_H = 52;
const LP_BODY_LEFT = 158;
const LP_BODY_TOP = 206;
const LP_BODY_W = 442;
const LP_BODY_H = 309;
/** Wrapper cell 272×241; inner asset shown at 241×272 then rotated 90° */
const LP_WRAP_LEFT = 706;
const LP_WRAP_TOP = 61;
const LP_WRAP_W = 272;
const LP_WRAP_H = 241;
const LP_INNER_W = 241;
const LP_INNER_H = 272;
const LP_HERO_LEFT = 1022;
const LP_HERO_TOP = 61;
const LP_HERO_SIZE = 547;
const LP_SCALE_LEFT = 706;
const LP_SCALE_TOP = 336;
const LP_SCALE_SIZE = 272;

/** Remake “Personal Magazine Spread” — Figma spec (1728×656 white band) */
const MS_TITLE_LEFT = 132;
const MS_TITLE_TOP = 75;
const MS_TITLE_W = 386;
const MS_TITLE_H = 52;
const MS_LEFT_IMG_LEFT = 125;
const MS_LEFT_IMG_TOP = 164;
const MS_LEFT_IMG_W = 537;
const MS_LEFT_IMG_H = 336;
const MS_TR_LEFT = 740;
const MS_TR_TOP = 82;
const MS_TR_W = 370;
const MS_TR_H = 231;
const MS_BR_LEFT = 740;
const MS_BR_TOP = 350;
const MS_BR_W = 370;
const MS_BR_H = 231;
const MS_TEXT_LEFT = 1188;
const MS_TEXT_TOP = 164;
const MS_TEXT_W = 414;
const MS_TEXT_H = 342;

/**
 * Case study layout — same px spec for every carousel project (`/work/project/:slug`).
 */
export default function WorkProjectCaseStudyPage() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getWorkProjectCaseStudy(slug) : null;
  const slotIndex = slug ? workCarouselSlotForSlug(slug) : null;

  const { blocks, loading, error } = useArenaPortfolio();

  const imageUrl = useMemo(() => {
    if (slotIndex === null) return null;
    const urls = resolveWorkCarouselUrlsFromArena(blocks);
    return urls[slotIndex] ?? null;
  }, [blocks, slotIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") navigate("/work");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  if (!slug || study === null || slotIndex === null) {
    return <Navigate to="/work" replace />;
  }

  return (
    <motion.div
      className="relative size-full overflow-hidden bg-[#f9f3e7]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {error ? (
        <p
          className="absolute left-[250px] top-[44px] z-20 rounded-sm border border-red-400/50 bg-[#f9f3e7]/95 px-2 py-1 font-['Castoro_Titling',serif] text-[12px] text-red-800"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      {loading ? (
        <p className="absolute left-[250px] top-[44px] z-20 font-['Castoro_Titling',serif] text-[12px] text-[#113967]/80">
          Loading…
        </p>
      ) : null}

      <div className="absolute left-0 top-[175px] box-border h-[658px] w-[1728px] max-w-none shrink-0">
        <div className="h-[2px] w-full shrink-0 bg-[#f9f3e7]" aria-hidden />
        <div className="relative h-[656px] w-full overflow-hidden bg-white">
          {study.biteBuddyLayout ? (
            <>
              <p
                className="absolute m-0 box-border font-['Sorts_Mill_Goudy',serif] text-[22px] font-normal leading-normal text-[#113967]"
                style={{
                  left: BB_TITLE_LEFT,
                  top: BB_TITLE_TOP,
                  width: BB_TITLE_W,
                  height: BB_TITLE_H,
                }}
              >
                {study.biteBuddyLayout.pageTitle}
              </p>
              <div
                className="absolute box-border overflow-hidden bg-black"
                style={{
                  left: BB_VIDEO_LEFT,
                  top: BB_VIDEO_TOP,
                  width: BB_VIDEO_W,
                  height: BB_VIDEO_H,
                }}
              >
                <video
                  className="size-full object-cover object-center"
                  src={BITE_BUDDY_VIDEO_SRC}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Screen recording of Bite Buddy app interaction"
                />
              </div>
              <img
                src={bitebuddyMockupPhones}
                alt={study.imageAlt}
                className="absolute box-border object-cover object-center"
                style={{
                  left: BB_IMG_LEFT,
                  top: BB_IMG_TOP,
                  width: BB_IMG_W,
                  height: BB_IMG_H,
                }}
                draggable={false}
              />
              <div
                className="absolute box-border overflow-hidden font-['Sorts_Mill_Goudy',serif] text-[20px] font-normal leading-normal text-[#113967]"
                style={{
                  left: BB_TEXT_LEFT,
                  top: BB_TEXT_TOP,
                  width: BB_TEXT_W,
                  height: BB_TEXT_H,
                }}
              >
                {study.biteBuddyLayout.paragraphs.map((p, i) => (
                  <p key={i} className="m-0 [&:not(:first-child)]:mt-5">
                    {p}
                  </p>
                ))}
              </div>
            </>
          ) : study.lollipopLayout ? (
            <>
              <p
                className="absolute m-0 box-border font-['Sorts_Mill_Goudy',serif] text-[22px] font-normal leading-normal text-[#113967]"
                style={{
                  left: LP_TITLE_LEFT,
                  top: LP_TITLE_TOP,
                  width: LP_TITLE_W,
                  height: LP_TITLE_H,
                }}
              >
                {study.lollipopLayout.pageTitle}
              </p>
              <div
                className="absolute box-border overflow-hidden font-['Sorts_Mill_Goudy',serif] text-[20px] font-normal leading-normal text-[#113967]"
                style={{
                  left: LP_BODY_LEFT,
                  top: LP_BODY_TOP,
                  width: LP_BODY_W,
                  height: LP_BODY_H,
                }}
              >
                <p className="m-0">{study.lollipopLayout.description}</p>
              </div>
              <div
                className="absolute overflow-hidden bg-white"
                style={{
                  left: LP_WRAP_LEFT,
                  top: LP_WRAP_TOP,
                  width: LP_WRAP_W,
                  height: LP_WRAP_H,
                }}
              >
                <img
                  src={lollipopWrapperPattern}
                  alt="Watermelon Dum-Dums wrapper pattern"
                  className="absolute max-w-none object-cover"
                  style={{
                    width: LP_INNER_W,
                    height: LP_INNER_H,
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%) rotate(90deg)",
                  }}
                  draggable={false}
                />
              </div>
              <img
                src={lollipopScalePhoto}
                alt="Person standing next to the oversized lollipop prop for scale"
                className="absolute box-border object-cover object-center"
                style={{
                  left: LP_SCALE_LEFT,
                  top: LP_SCALE_TOP,
                  width: LP_SCALE_SIZE,
                  height: LP_SCALE_SIZE,
                }}
                draggable={false}
              />
              <img
                src={lollipopHero}
                alt={study.imageAlt}
                className="absolute box-border object-cover object-center"
                style={{
                  left: LP_HERO_LEFT,
                  top: LP_HERO_TOP,
                  width: LP_HERO_SIZE,
                  height: LP_HERO_SIZE,
                }}
                draggable={false}
              />
            </>
          ) : study.magazineSpreadLayout ? (
            <>
              <p
                className="absolute m-0 box-border font-['Sorts_Mill_Goudy',serif] text-[22px] font-normal leading-normal text-[#113967]"
                style={{
                  left: MS_TITLE_LEFT,
                  top: MS_TITLE_TOP,
                  width: MS_TITLE_W,
                  height: MS_TITLE_H,
                }}
              >
                {study.magazineSpreadLayout.pageTitle}
              </p>
              <img
                src={remakeMagLeftSpread}
                alt="Paige's Guide to Staying Calm: two-page product spread on cream"
                className="absolute box-border object-cover object-top"
                style={{
                  left: MS_LEFT_IMG_LEFT,
                  top: MS_LEFT_IMG_TOP,
                  width: MS_LEFT_IMG_W,
                  height: MS_LEFT_IMG_H,
                }}
                draggable={false}
              />
              <img
                src={remakeMagTopRight}
                alt="Magazine spread: black background with calm vertical type and numbered products"
                className="absolute box-border object-cover object-top"
                style={{
                  left: MS_TR_LEFT,
                  top: MS_TR_TOP,
                  width: MS_TR_W,
                  height: MS_TR_H,
                }}
                draggable={false}
              />
              <img
                src={remakeMagGuideSpread}
                alt="Paige's guide to staying calm: editorial product spread"
                className="absolute box-border object-cover object-top"
                style={{
                  left: MS_BR_LEFT,
                  top: MS_BR_TOP,
                  width: MS_BR_W,
                  height: MS_BR_H,
                }}
                draggable={false}
              />
              <div
                className="absolute box-border overflow-hidden font-['Sorts_Mill_Goudy',serif] text-[20px] font-normal leading-normal text-[#113967]"
                style={{
                  left: MS_TEXT_LEFT,
                  top: MS_TEXT_TOP,
                  width: MS_TEXT_W,
                  height: MS_TEXT_H,
                }}
              >
                {study.magazineSpreadLayout.paragraphs.map((p, i) => (
                  <p key={i} className="m-0 [&:not(:first-child)]:mt-5">
                    {p}
                  </p>
                ))}
              </div>
            </>
          ) : study.stagedPhotography ? (
            <>
              <p
                className="absolute m-0 box-border font-['Sorts_Mill_Goudy',serif] text-[22px] font-normal leading-normal text-[#113967]"
                style={{
                  left: FL_TITLE_LEFT,
                  top: FL_TITLE_TOP,
                  width: FL_TITLE_W,
                  height: FL_TITLE_H,
                }}
              >
                {study.stagedPhotography.pageTitle}
              </p>
              <div
                className="absolute box-border overflow-hidden whitespace-pre-wrap font-['Sorts_Mill_Goudy',serif] text-[20px] font-normal leading-normal text-[#113967]"
                style={{
                  left: FL_BODY_LEFT,
                  top: FL_BODY_TOP,
                  width: FL_BODY_W,
                  height: FL_BODY_H,
                }}
              >
                {study.stagedPhotography.paragraphs.map((p, i) => (
                  <p key={i} className="m-0 [&:not(:first-child)]:mt-5">
                    {p}
                  </p>
                ))}
              </div>
              <img
                src={flapperStillLifeShoeLace}
                alt="Flapper still life: rhinestone-strapped black heel on white lace with scattered pearls and glass"
                className="absolute box-border object-cover object-center"
                style={{
                  left: FL_IMG1_LEFT,
                  top: FL_IMG1_TOP,
                  width: FL_IMG1_W,
                  height: FL_IMG1_H,
                }}
                draggable={false}
              />
              <img
                src={flapperStillLifeGlassPearls}
                alt="Still life: overturned cut glass, scattered pearls, gold sequins, and feathers on black"
                className="absolute box-border object-cover object-center"
                style={{
                  left: FL_IMG2_LEFT,
                  top: FL_IMG2_TOP,
                  width: FL_IMG2_W,
                  height: FL_IMG2_H,
                  objectPosition: "50% 22%",
                }}
                draggable={false}
              />
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={study.imageAlt}
                  className="absolute box-border object-cover object-center"
                  style={{
                    left: FL_IMG3_LEFT,
                    top: FL_IMG3_TOP,
                    width: FL_IMG3_W,
                    height: FL_IMG3_H,
                  }}
                  draggable={false}
                />
              ) : (
                <div
                  className="absolute flex items-center justify-center bg-[#f0f4f8] text-center font-['Sorts_Mill_Goudy',serif] text-[20px] text-[#113967]"
                  style={{
                    left: FL_IMG3_LEFT,
                    top: FL_IMG3_TOP,
                    width: FL_IMG3_W,
                    height: FL_IMG3_H,
                  }}
                >
                  Image loading…
                </div>
              )}
            </>
          ) : study.objectStudy ? (
            <>
              <p
                className="absolute m-0 box-border font-['Sorts_Mill_Goudy',serif] text-[24px] font-normal leading-[1.1] text-[#113967]"
                style={{ left: OS_LEFT, top: OS_TITLE_TOP, maxWidth: 640 }}
              >
                {study.objectStudy.pageTitle}
              </p>
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={study.imageAlt}
                  className="absolute box-border object-contain object-center"
                  style={{
                    left: OS_LEFT,
                    top: OS_ROW_TOP,
                    width: OS_HERO,
                    height: OS_HERO,
                  }}
                  draggable={false}
                />
              ) : (
                <div
                  className="absolute flex items-center justify-center bg-[#f0f4f8] text-center font-['Sorts_Mill_Goudy',serif] text-[20px] text-[#113967]"
                  style={{
                    left: OS_LEFT,
                    top: OS_ROW_TOP,
                    width: OS_HERO,
                    height: OS_HERO,
                  }}
                >
                  Image loading…
                </div>
              )}
              <img
                src={lemonDictionaryTextureSpread}
                alt="Book spread: dictionary entry for lemon beside embroidered lemon-slice texture"
                className="absolute box-border object-contain object-center"
                style={{
                  left: OS_GRID_LEFT,
                  top: OS_ROW_TOP,
                  width: OS_GRID,
                  height: OS_MID_SLICE_H,
                }}
                draggable={false}
              />
              <img
                src={lemonLemonadeRecipePair}
                alt="Lemonade glass illustration and homemade lemonade recipe card on striped paper"
                className="absolute box-border object-contain object-center"
                style={{
                  left: OS_GRID_LEFT,
                  top: OS_ROW_TOP + OS_MID_SLICE_H + OS_MID_GAP,
                  width: OS_GRID,
                  height: OS_MID_SLICE_H,
                }}
                draggable={false}
              />
              <div
                className="absolute box-border font-['Sorts_Mill_Goudy',serif] text-[20px] font-normal leading-[1.55] text-[#113967]"
                style={{
                  left: OS_TEXT_LEFT,
                  top: OS_ROW_TOP,
                  width: OS_TEXT_W,
                }}
              >
                {study.objectStudy.paragraphs.map((p, i) => (
                  <p key={i} className="m-0 [&:not(:first-child)]:mt-5">
                    {p}
                  </p>
                ))}
              </div>
            </>
          ) : (
            <>
              <p
                className="absolute m-0 box-border font-['Sorts_Mill_Goudy',serif] text-[24px] font-normal leading-none text-[#113967]"
                style={{ left: 117, top: 65, width: 386, height: 52 }}
              >
                {study.categoryLabel}
              </p>

              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={study.imageAlt}
                  className="absolute box-border object-contain object-left"
                  style={{ left: 111, top: 110, width: 611, height: 484 }}
                  draggable={false}
                />
              ) : (
                <div
                  className="absolute flex items-center justify-center bg-[#f0f4f8] text-center font-['Sorts_Mill_Goudy',serif] text-[20px] text-[#113967]"
                  style={{ left: 111, top: 110, width: 611, height: 484 }}
                >
                  Image loading…
                </div>
              )}

              <div
                className="absolute box-border overflow-y-auto text-[#113967]"
                style={{ left: 782, top: 167, width: 316, height: 191 }}
              >
                <h1 className="m-0 font-['Sorts_Mill_Goudy',serif] text-[24px] font-normal leading-tight text-[#113967]">
                  {study.title}
                </h1>
                <p className="m-0 mt-2 font-['Sorts_Mill_Goudy',serif] text-[20px] font-normal leading-snug text-[#113967]">
                  {study.subhead}
                </p>
              </div>

              <div
                className="absolute box-border overflow-y-auto font-['Sorts_Mill_Goudy',serif] text-[20px] font-normal leading-[1.55] text-[#113967]"
                style={{ left: 1158, top: 167, width: 430, height: 369 }}
              >
                <p className="m-0">
                  {study.bodyParagraphBeforeBreak}
                  <br />
                  {study.bodyParagraphAfterBreak}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      <DesignHeaderNav
        second={{ to: "/work", label: "close" }}
        secondAriaLabel="Back to work gallery"
      />
      <a
        href={CONTACT_MAILTO}
        aria-label="Email pboone1@vols.utk.edu"
        className="-translate-x-1/2 absolute left-[782px] top-[898px] z-10 w-[146px] cursor-pointer text-center font-['Cedarville_Cursive',cursive] text-[18pt] not-italic leading-[normal] text-[#113967] no-underline hover:opacity-80"
      >
        email
      </a>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="-translate-x-1/2 absolute left-[928.5px] top-[898px] z-10 w-[179px] cursor-pointer text-center font-['Cedarville_Cursive',cursive] text-[18pt] not-italic leading-[normal] text-[#113967] no-underline hover:opacity-80"
      >
        instagram
      </a>
    </motion.div>
  );
}
