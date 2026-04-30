import type { WorkCarouselProjectSlug } from "./workGrid";
import { workCarouselSlugForSlot } from "./workGrid";

export type WorkProjectCaseStudyContent = {
  slug: WorkCarouselProjectSlug;
  imageAlt: string;
  categoryLabel: string;
  /** If set, used for `/work` carousel caption only (case study band title unchanged). */
  carouselCaption?: string;
  title: string;
  subhead: string;
  bodyParagraphBeforeBreak: string;
  bodyParagraphAfterBreak: string;
  /**
   * Alternate layout: hero (Are.na) + 2×2 montage + three body paragraphs (lemon / Object Study Book).
   */
  objectStudy?: {
    pageTitle: string;
    paragraphs: [string, string, string];
  };
  /**
   * Flapper: text left, stacked squares center, tall image right (equal outer margins, shared gutter).
   */
  stagedPhotography?: {
    pageTitle: string;
    paragraphs: [string, string, string];
  };
  /** Bite Buddy: heading + cropped video + mockup + description (Figma px). */
  biteBuddyLayout?: {
    pageTitle: string;
    paragraphs: [string, string, string];
  };
  /** Lollipop: Large Object Construction — Figma px layout */
  lollipopLayout?: {
    pageTitle: string;
    description: string;
  };
  /** Remake: Personal Magazine Spread — Figma px layout */
  magazineSpreadLayout?: {
    pageTitle: string;
    paragraphs: [string, string];
  };
};

export const WORK_PROJECT_CASE_STUDIES: Record<WorkCarouselProjectSlug, WorkProjectCaseStudyContent> = {
  bitebuddy: {
    slug: "bitebuddy",
    imageAlt: "BiteBuddy app interface: three phone screens on plum background",
    categoryLabel: "Product design",
    title: "BiteBuddy",
    subhead: "A friendly meal-planning companion for busy students.",
    bodyParagraphBeforeBreak: "",
    bodyParagraphAfterBreak: "",
    biteBuddyLayout: {
      pageTitle: "Public, Utility",
      paragraphs: [
        "This project explores ways to improve accessibility and confidence for those with food allergies when eating out in Knoxville. It introduces a public platform that allows users to filter restaurant options by food allergies, preferred cuisines, and neighborhoods within Knoxville.",
        "The app also features shared community spaces where users can ask questions, make recommendations, and discuss concerns with others who have similar dietary restrictions.",
        "This app was created with the help of agentic code.",
      ],
    },
  },
  lemon: {
    slug: "lemon",
    imageAlt:
      "Object study book: striped cover with lemon slice and cut lemons on greenery",
    categoryLabel: "Object Study Book",
    title: "",
    subhead: "",
    bodyParagraphBeforeBreak: "",
    bodyParagraphAfterBreak: "",
    objectStudy: {
      pageTitle: "Object Study Book",
      paragraphs: [
        "This project explored the concept of 'form storming' by experimenting with typographic, physical, digital, AI-generated, and 3D spaces to create a range of visually engaging compositions.",
        "Using a lemon as my subject, I highlighted its texture, color, and form across these mediums, demonstrating how a simple object could be reinterpreted through design.",
        "The final deliverable was a curated book that showcases these explorations, highlighting the transformation of the lemon into a dynamic visual study.",
      ],
    },
  },
  flapper: {
    slug: "flapper",
    imageAlt:
      "Flapper-era still life: rhinestone heel on white lace with pearls and overturned glass",
    categoryLabel: "Editorial illustration",
    title: "",
    subhead: "",
    bodyParagraphBeforeBreak: "",
    bodyParagraphAfterBreak: "",
    stagedPhotography: {
      pageTitle: "Staged Photography",
      paragraphs: [
        "This project explores staged still-life photography in a 1920s flapper idiom—rhinestone, pearl, glass, and lace arranged for dramatic contrast and a sense of after-hours glamour.",
        "Lighting was kept directional so sparkle and texture read clearly against deep shadow, balancing busy props with intentional negative space in the frame.",
        "The set was refined through iteration so the eye moves from glass and spill to footwear and jewelry, yielding a series that reads as both editorial and theatrical.",
      ],
    },
  },
  athletic: {
    slug: "athletic",
    imageAlt: "Editorial collage: Eagles and Bengals players with torn paper texture",
    categoryLabel: "Editorial illustration",
    carouselCaption: "Editorial Illustration",
    title: "The Athletic",
    subhead: "Eagles bury the Bengals to end an undefeated October: ‘The vibes are very high’",
    bodyParagraphBeforeBreak:
      "This project involved designing an editorial image based on an assigned publication, where I was given The Athletic and selected an article discussing the recent Eagles/Bengals NFL game.",
    bodyParagraphAfterBreak:
      "I created the final image using collage techniques, combining ripped paper, illustration, and scanned layers to capture the energy and momentum of the game. Adobe Illustrator was used to refine and integrate the elements, resulting in a dynamic composition that reflects both the tone of the article and the aesthetics of sports media.",
  },
  lollipop: {
    slug: "lollipop",
    imageAlt: "Large-scale Dum-Dums watermelon lollipop prop on a white pedestal",
    categoryLabel: "Packaging & illustration",
    title: "",
    subhead: "",
    bodyParagraphBeforeBreak: "",
    bodyParagraphAfterBreak: "",
    lollipopLayout: {
      pageTitle: "Large Object Construction",
      description:
        "This project documents the construction of a three-foot 3D model of a Dum-Dums lollipop: an armature in cardboard, surface modeling with papier-mâché, and digitally printed wrapper art scaled to read as authentic candy packaging at an exaggerated size.",
    },
  },
  remake: {
    slug: "remake",
    imageAlt: "Magazine spread iterations: pink grid guide, black calm spread, and asymmetric calm layout",
    categoryLabel: "Editorial design",
    title: "",
    subhead: "",
    bodyParagraphBeforeBreak: "",
    bodyParagraphAfterBreak: "",
    magazineSpreadLayout: {
      pageTitle: "Personal Magazine Spread",
      paragraphs: [
        "This project focused on designing a magazine spread centered around personal items that support everyday life, with my concept highlighting objects I use to stay calm and balanced during overwhelming moments.",
        "I wove these personal items into a cohesive visual narrative, using photos and layout to communicate a sense of ease and stability. The spread was built in Adobe InDesign using a strict grid system, reinforcing structure and consistency throughout the design.",
      ],
    },
  },
};

/** Title shown at top of white band on `/work/project/:slug` (matches carousel labels). */
export function getWorkProjectCaseStudyPageTitle(slug: WorkCarouselProjectSlug): string {
  const study = WORK_PROJECT_CASE_STUDIES[slug];
  if (study.biteBuddyLayout) return study.biteBuddyLayout.pageTitle;
  if (study.objectStudy) return study.objectStudy.pageTitle;
  if (study.stagedPhotography) return study.stagedPhotography.pageTitle;
  if (study.magazineSpreadLayout) return study.magazineSpreadLayout.pageTitle;
  if (study.lollipopLayout) return study.lollipopLayout.pageTitle;
  if (study.title.trim() !== "") return study.title;
  return study.categoryLabel;
}

export function getWorkCarouselSlotTitle(slotIndex: number): string {
  const slug = workCarouselSlugForSlot(slotIndex);
  if (!slug) return "";
  const study = WORK_PROJECT_CASE_STUDIES[slug as WorkCarouselProjectSlug];
  if (study.carouselCaption?.trim()) return study.carouselCaption.trim();
  return getWorkProjectCaseStudyPageTitle(slug as WorkCarouselProjectSlug);
}

export function getWorkProjectCaseStudy(slug: string): WorkProjectCaseStudyContent | null {
  if (slug in WORK_PROJECT_CASE_STUDIES) {
    return WORK_PROJECT_CASE_STUDIES[slug as WorkCarouselProjectSlug];
  }
  return null;
}
