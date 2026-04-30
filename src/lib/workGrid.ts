import type { ArenaImageBlock } from "./arena";

/** Number of frames on the horizontal Work carousel */
export const WORK_CAROUSEL_SLOT_COUNT = 6;

/**
 * Image titles on Are.na (`my-portfolio-srn1tkqckwu`) in carousel order.
 * Resolver matches block title case-insensitively (exact full title).
 */
export const WORK_CAROUSEL_ARENA_TITLES = [
  "bitebuddymock.jpg",
  "lemon_cropped.jpg",
  "flapperfinal2-copy.jpg",
  "finaleagles.jpg",
  "lolipopfinalimage.jpg",
  "remake_final_mag.jpg",
] as const;

/**
 * URL slug for `/work/project/:slug` — same order as `WORK_CAROUSEL_ARENA_TITLES`.
 */
export const WORK_CAROUSEL_PROJECT_SLUGS = [
  "bitebuddy",
  "lemon",
  "flapper",
  "athletic",
  "lollipop",
  "remake",
] as const;

export type WorkCarouselProjectSlug = (typeof WORK_CAROUSEL_PROJECT_SLUGS)[number];

export function workCarouselSlugForSlot(slotIndex: number): string | null {
  if (slotIndex < 0 || slotIndex >= WORK_CAROUSEL_SLOT_COUNT) return null;
  return WORK_CAROUSEL_PROJECT_SLUGS[slotIndex];
}

export function workCarouselSlotForSlug(slug: string): number | null {
  const i = WORK_CAROUSEL_PROJECT_SLUGS.indexOf(slug as WorkCarouselProjectSlug);
  return i === -1 ? null : i;
}

export function resolveWorkCarouselUrlsFromArena(
  blocks: ArenaImageBlock[],
): (string | null)[] {
  const byTitle = new Map<string, string>();
  for (const b of blocks) {
    const key = (b.title ?? "").trim().toLowerCase();
    if (key) byTitle.set(key, b.previewUrl);
  }
  return WORK_CAROUSEL_ARENA_TITLES.map(
    (title) => byTitle.get(title.toLowerCase()) ?? null,
  );
}
