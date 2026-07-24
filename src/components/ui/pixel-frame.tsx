import * as React from "react";
import { cn } from "@/lib/utils";

const colorMap: Record<string, string> = {
  banana: "#F5B942",
  violet: "#7C5CFF",
  mint: "#3DDC97",
  rose: "#FF5C7A",
  sky: "#4FC3F7",
};

export function PixelFrame({
  children,
  color = "banana",
  className,
}: {
  children: React.ReactNode;
  color?: keyof typeof colorMap;
  className?: string;
}) {
  return (
    <div
      className={cn("pixel-frame", className)}
      style={{ ["--pf-color" as string]: colorMap[color] }}
    >
      <span className="pf-tr" />
      <span className="pf-br" />
      {children}
    </div>
  );
}
