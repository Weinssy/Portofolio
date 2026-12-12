export type KitsuneMood = "calm" | "happy" | "curious";

export interface PixelRect {
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
}

export const KITSUNE_PALETTE: Record<string, string> = {
  B: "#0a0a0a",
  K: "#141418",
  O: "#2c2a30",
  W: "#f4f2ee",
  S: "#cec8c0",
  R: "#ef4444",
  D: "#b91c1c",
  G: "#d6d1c9",
};

export const KITSUNE_GRIDS: Record<KitsuneMood, readonly string[]> = {
  calm: [
    "..............................",
    "...............B........B.....",
    "....R.........BKB......BKB....",
    "...R.R.......BOKWB....BWKOB...",
    "....R.......BOKRWWB..BWWRKOB..",
    "...........BOKRRWWBBBBWWRRKOB.",
    "...BBB.....BWRRWWWWWWWWWRRWB..",
    "..BRRRB...BWWWWWWWWRRWWWWWWWB.",
    ".BDRRRWB..BWWWWWWWRWWRWWWWWWB.",
    ".BDRWWWB.BWWWWWWWWWWWWWWWWWWB.",
    ".BWWWWWB.BWWWRKWWWWWWWWKRWWWB.",
    "..BWWWWB.BWWWWKWWWWWWWWKWWWWB.",
    "..BWWWWBBWWWWWWWWWWKWWWWWWWWB.",
    "...BWWWWWWWWWWRWWWWWWWRWWWWWB.",
    "...BSWWWWWWWWWWWWWWWWWWWWWWB..",
    "....BSWWWWWWWWWWWWWWWWWWWWB...",
    ".....BSWWWWWWWWWWWWWWWWWWB..R.",
    "......BSWWWWWWWSSWWWWWWWB..R.R",
    ".......BSSWWWWWWWWWWWWSSB...R.",
    "....G....BSSSSSSSSSSSSSB......",
    "...GGG....BBBBBBBBBBBBB.......",
    "....G.........................",
    "..............................",
    "..............................",
  ],
  happy: [
    "..............................",
    "...............B........B.....",
    "....R.........BKB......BKB....",
    "...R.R.......BOKWB....BWKOB...",
    "....R.......BOKRWWB..BWWRKOB..",
    "...........BOKRRWWBBBBWWRRKOB.",
    "...BBB.....BWRRWWWWWWWWWRRWB..",
    "..BRRRGB..BWWWWWWWWRRWWWWWWWB.",
    ".BDRRRWB..BWWWWWWWRWWRWWWWWWB.",
    ".BDRWWWB.BWWWWWWWWWWWWWWWWWWB.",
    ".BWWWWWB.BWWWWKWWWWWWWWKWWWWB.",
    "..BWWWWB.BWWWKWWKWWWWKWWKWWWB.",
    "..BWWWWBBWWWWWWWWWWKWWWWWWWWB.",
    "...BWWWWWWWWWRRWWWWWWWWRRWWWB.",
    "...BSWWWWWWWWWWWWWWWWWWWWWWB..",
    "....BSWWWWWWWWWWWWWWWWWWWWB...",
    ".....BSWWWWWWWWWWWWWWWWWWB..R.",
    "......BSWWWWWWWSSWWWWWWWB..R.R",
    ".......BSSWWWWWWWWWWWWSSB...R.",
    "....G....BSSSSSSSSSSSSSB......",
    "...GGG....BBBBBBBBBBBBB.......",
    "....G.........................",
    "..............................",
    "..............................",
  ],
  curious: [
    "...........................RR.",
    "...............B........B.R..R",
    "..............BKB......BKB..R.",
    ".............BOKWB....BWKOBR..",
    "............BOKRWWB..BWWRKOB..",
    "...........BOKRRWWBBBBWWRRKOB.",
    "...BBB.....BWRRWWWWWWWWWRRWBR.",
    "..BRRRB...BWWWWWWWWRRWWWWWWWB.",
    ".BDRRRWB..BWWWWWWWRWWRWWWWWWB.",
    ".BDRWWWB.BWWWWWWWWWWWWWWWWWWB.",
    ".BWWWWWB.BWWWRKWWWWWWWWKRWWWB.",
    "..BWWWWB.BWWWWKWWWWWWWWKWWWWB.",
    "..BWWWWBBWWWWWWWWWWKWWWWWWWWB.",
    "...BWWWWWWWWWWRWWWWWWWRWWWWWB.",
    "...BSWWWWWWWWWWWWWWWWWWWWWWB..",
    "....BSWWWWWWWWWWWWWWWWWWWWB...",
    ".....BSWWWWWWWWWWWWWWWWWWB..R.",
    "......BSWWWWWWWSSWWWWWWWB..R.R",
    ".......BSSWWWWWWWWWWWWSSB...R.",
    "....G....BSSSSSSSSSSSSSB......",
    "...GGG....BBBBBBBBBBBBB.......",
    "....G.........................",
    "..............................",
    "..............................",
  ],
};

export const KITSUNE_EMBLEM_GRID: readonly string[] = [
  "................",
  "..B..........B..",
  ".BKB........BKB.",
  ".BOKB......BKOB.",
  ".BWRKB....BKRWB.",
  ".BWRRWB..BWRRWB.",
  ".BWRRWWBBWWRRWB.",
  ".BWWWWWRRWWWWWB.",
  "BWWWWWRWWRWWWWWB",
  "BWWWRKWWWWKRWWWB",
  "BWWWWKWWWWKWWWWB",
  ".BWWWWWKWWWWWWB.",
  ".BSWWWRWWRWWWSB.",
  "..BSSWWWWWWSSB..",
  "....BBBBBBBB....",
  "................",
];

// Merge adjacent same-color pixels per row to keep inline SVG compact and sharp.
export function gridToRects(grid: readonly string[]): PixelRect[] {
  const rects: PixelRect[] = [];

  for (let y = 0; y < grid.length; y += 1) {
    const row = grid[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      const fill = KITSUNE_PALETTE[ch];
      if (!fill) {
        x += 1;
        continue;
      }

      let end = x + 1;
      while (end < row.length && row[end] === ch) {
        end += 1;
      }

      rects.push({ x, y, width: end - x, height: 1, fill });
      x = end;
    }
  }

  return rects;
}

const PRECOMPUTED: Record<KitsuneMood, PixelRect[]> = {
  calm: gridToRects(KITSUNE_GRIDS.calm),
  happy: gridToRects(KITSUNE_GRIDS.happy),
  curious: gridToRects(KITSUNE_GRIDS.curious),
};

const EMBLEM_RECTS = gridToRects(KITSUNE_EMBLEM_GRID);

interface PixelKitsuneProps {
  mood?: KitsuneMood;
  className?: string;
  decorative?: boolean;
  label?: string;
}

export function PixelKitsune({
  mood = "calm",
  className = "h-auto w-full",
  decorative = true,
  label,
}: PixelKitsuneProps) {
  const rects = PRECOMPUTED[mood];

  return (
    <svg
      viewBox="0 0 30 24"
      width={360}
      height={288}
      shapeRendering="crispEdges"
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : label}
      className={className}
    >
      {rects.map((rect) => (
        <rect
          key={`${rect.x}-${rect.y}-${rect.fill}`}
          x={rect.x}
          y={rect.y}
          width={rect.width}
          height={rect.height}
          fill={rect.fill}
        />
      ))}
    </svg>
  );
}

export function PixelKitsuneEmblem({
  className = "h-7 w-7",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={28}
      height={28}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {EMBLEM_RECTS.map((rect) => (
        <rect
          key={`${rect.x}-${rect.y}-${rect.fill}`}
          x={rect.x}
          y={rect.y}
          width={rect.width}
          height={rect.height}
          fill={rect.fill}
        />
      ))}
    </svg>
  );
}
