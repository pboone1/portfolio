export const ARENA_SELECTIONS_EVENT = "arena-selections-changed";
const STORAGE_KEY = "arena-portfolio-site:v1";

export const GALLERY_SLOT_COUNT = 7;
export const DETAIL_SLOT_COUNT = 4;

export type ArenaSiteSelection = {
  v: 1;
  gallery: Array<number | null>;
  detail: Array<number | null>;
};

function defaultSelection(): ArenaSiteSelection {
  return {
    v: 1,
    gallery: Array(GALLERY_SLOT_COUNT).fill(null),
    detail: Array(DETAIL_SLOT_COUNT).fill(null),
  };
}

function normalizeSlotArray(
  raw: unknown,
  length: number,
): Array<number | null> {
  const out: Array<number | null> = Array(length).fill(null);
  if (!Array.isArray(raw)) return out;
  for (let i = 0; i < length; i++) {
    const x = raw[i];
    out[i] = typeof x === "number" && Number.isFinite(x) ? x : null;
  }
  return out;
}

export function loadArenaSelections(): ArenaSiteSelection {
  if (typeof window === "undefined") return defaultSelection();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSelection();
    const parsed = JSON.parse(raw) as Partial<ArenaSiteSelection>;
    if (parsed?.v !== 1) return defaultSelection();
    return {
      v: 1,
      gallery: normalizeSlotArray(parsed.gallery, GALLERY_SLOT_COUNT),
      detail: normalizeSlotArray(parsed.detail, DETAIL_SLOT_COUNT),
    };
  } catch {
    return defaultSelection();
  }
}

export function saveArenaSelections(selection: ArenaSiteSelection) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
  window.dispatchEvent(new CustomEvent(ARENA_SELECTIONS_EVENT));
}

export function assignGalleryBlock(slot: number, blockId: number | null) {
  const s = loadArenaSelections();
  if (slot < 0 || slot >= GALLERY_SLOT_COUNT) return;
  s.gallery[slot] = blockId;
  saveArenaSelections(s);
}

export function assignDetailBlock(slot: number, blockId: number | null) {
  const s = loadArenaSelections();
  if (slot < 0 || slot >= DETAIL_SLOT_COUNT) return;
  s.detail[slot] = blockId;
  saveArenaSelections(s);
}
