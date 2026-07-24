"use client";
import { useMemo } from "react";

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function PixelAvatar({
  seed,
  accent = "#F5B942",
  size = 160,
  className,
}: {
  seed: number;
  accent?: string;
  size?: number;
  className?: string;
}) {
  const cells = useMemo(() => {
    const rand = seededRandom(seed);
    const cols = 8;
    const rows = 8;
    const half = cols / 2;
    const grid: number[][] = Array.from({ length: rows }, () => Array(half).fill(0));
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < half; x++) {
        // bias fill toward center for a face-like silhouette
        const centerBias = y > 1 && y < 7 ? 0.55 : 0.3;
        grid[y][x] = rand() < centerBias ? 1 : 0;
      }
    }
    return grid;
  }, [seed]);

  const cellSize = size / 8;

  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        display: "grid",
        gridTemplateColumns: `repeat(8, ${cellSize}px)`,
        gridTemplateRows: `repeat(8, ${cellSize}px)`,
        borderRadius: 16,
        overflow: "hidden",
        background: "linear-gradient(160deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
      }}
    >
      {cells.map((row, y) =>
        row
          .map((v, x) => (
            <div
              key={`l-${y}-${x}`}
              style={{
                gridColumn: x + 1,
                gridRow: y + 1,
                background: v ? accent : "transparent",
                opacity: v ? 0.85 - y * 0.02 : 0,
              }}
            />
          ))
          .concat(
            row.map((v, x) => (
              <div
                key={`r-${y}-${x}`}
                style={{
                  gridColumn: 8 - x,
                  gridRow: y + 1,
                  background: v ? accent : "transparent",
                  opacity: v ? 0.85 - y * 0.02 : 0,
                }}
              />
            ))
          )
      )}
    </div>
  );
}
