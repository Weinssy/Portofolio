import { describe, expect, it } from "vitest";
import {
  KITSUNE_EMBLEM_GRID,
  KITSUNE_GRIDS,
  KITSUNE_PALETTE,
  gridToRects,
} from "@/components/pixel-kitsune";

describe("Pixel Kitsune sprite grids and SVG run-length encoder", () => {
  it("keeps uniform 30x24 dimensions and valid palette symbols across all three moods", () => {
    for (const [mood, grid] of Object.entries(KITSUNE_GRIDS)) {
      expect(grid, `${mood} row count`).toHaveLength(24);
      for (const row of grid) {
        expect(row, `${mood} row width`).toHaveLength(30);
        for (const ch of row) {
          expect(ch === "." || ch in KITSUNE_PALETTE).toBe(true);
        }
      }
    }
  });

  it("keeps uniform 16x16 dimensions for the Kitsune emblem and favicon", () => {
    expect(KITSUNE_EMBLEM_GRID).toHaveLength(16);
    for (const row of KITSUNE_EMBLEM_GRID) {
      expect(row).toHaveLength(16);
      for (const ch of row) {
        expect(ch === "." || ch in KITSUNE_PALETTE).toBe(true);
      }
    }
  });

  it("merges adjacent same-color pixels into compact horizontal rects", () => {
    const rects = gridToRects(["..WWW.RR."]);
    expect(rects).toEqual([
      { x: 2, y: 0, width: 3, height: 1, fill: KITSUNE_PALETTE.W },
      { x: 6, y: 0, width: 2, height: 1, fill: KITSUNE_PALETTE.R },
    ]);
  });

  it("produces distinct eye/cheek pixels between calm and happy moods", () => {
    expect(KITSUNE_GRIDS.calm).not.toEqual(KITSUNE_GRIDS.happy);
    expect(KITSUNE_GRIDS.calm).not.toEqual(KITSUNE_GRIDS.curious);
  });
});
