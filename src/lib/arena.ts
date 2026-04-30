/** Are.na channel backing gallery/detail image slots */
export const ARENA_CHANNEL_SLUG = "my-portfolio-srn1tkqckwu";

export type ArenaImageBlock = {
  id: number;
  title: string | null;
  position: number;
  previewUrl: string;
};

type ArenaBlockRaw = {
  id?: number;
  type: string;
  title?: string | null;
  connection?: { position: number };
  image?: {
    src?: string;
    medium?: { src?: string };
    small?: { src?: string };
  };
};

type ArenaContentsResponse = {
  data?: ArenaBlockRaw[];
  meta?: { has_more_pages?: boolean };
};

function blockPreviewUrl(b: ArenaBlockRaw): string | null {
  return (
    b.image?.small?.src ||
    b.image?.medium?.src ||
    b.image?.src ||
    null
  );
}

/**
 * All image blocks in the channel, in channel order (Are.na connection position).
 * Images stay on Are.na; the site only stores which block id goes in each slot.
 */
export async function fetchArenaChannelImageBlocks(
  slug: string = ARENA_CHANNEL_SLUG,
): Promise<ArenaImageBlock[]> {
  const collected: ArenaBlockRaw[] = [];
  let page = 1;

  while (true) {
    const res = await fetch(
      `https://api.are.na/v3/channels/${encodeURIComponent(slug)}/contents?per=100&page=${page}`,
    );
    if (!res.ok) {
      throw new Error(`Are.na: could not load channel (${res.status})`);
    }
    const json = (await res.json()) as ArenaContentsResponse;
    const batch = json.data ?? [];
    for (const b of batch) {
      if (b.type === "Image") collected.push(b);
    }
    if (!json.meta?.has_more_pages || batch.length === 0) break;
    page += 1;
    if (page > 100) break;
  }

  collected.sort(
    (a, b) =>
      (a.connection?.position ?? 0) - (b.connection?.position ?? 0),
  );

  const out: ArenaImageBlock[] = [];
  for (const b of collected) {
    const previewUrl = blockPreviewUrl(b);
    if (b.id == null || !previewUrl) continue;
    out.push({
      id: b.id,
      title: b.title ?? null,
      position: b.connection?.position ?? 0,
      previewUrl,
    });
  }
  return out;
}
