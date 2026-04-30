import {
  ARENA_SELECTIONS_EVENT,
  type ArenaSiteSelection,
  DETAIL_SLOT_COUNT,
  GALLERY_SLOT_COUNT,
  loadArenaSelections,
} from "./arenaSelections";
import {
  ARENA_CHANNEL_SLUG,
  type ArenaImageBlock,
  fetchArenaChannelImageBlocks,
} from "./arena";
import { useCallback, useEffect, useMemo, useState } from "react";

function resolveSlotUrl(
  blocks: ArenaImageBlock[],
  assignedId: number | null,
  fallbackIndex: number,
): string | null {
  if (assignedId != null) {
    const b = blocks.find((x) => x.id === assignedId);
    if (b) return b.previewUrl;
  }
  return blocks[fallbackIndex]?.previewUrl ?? null;
}

export function useArenaPortfolio() {
  const [blocks, setBlocks] = useState<ArenaImageBlock[]>([]);
  const [selections, setSelections] = useState<ArenaSiteSelection>(
    loadArenaSelections,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const syncSelections = useCallback(() => {
    setSelections(loadArenaSelections());
  }, []);

  useEffect(() => {
    window.addEventListener(ARENA_SELECTIONS_EVENT, syncSelections);
    return () =>
      window.removeEventListener(ARENA_SELECTIONS_EVENT, syncSelections);
  }, [syncSelections]);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchArenaChannelImageBlocks(ARENA_CHANNEL_SLUG);
      setBlocks(list);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load Are.na");
      setBlocks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const galleryUrls = useMemo(() => {
    return Array.from({ length: GALLERY_SLOT_COUNT }, (_, i) =>
      resolveSlotUrl(blocks, selections.gallery[i] ?? null, i),
    );
  }, [blocks, selections.gallery]);

  const detailUrls = useMemo(() => {
    return Array.from({ length: DETAIL_SLOT_COUNT }, (_, i) =>
      resolveSlotUrl(blocks, selections.detail[i] ?? null, i),
    );
  }, [blocks, selections.detail]);

  return {
    blocks,
    galleryUrls,
    detailUrls,
    loading,
    error,
    refresh,
    selections,
  };
}
