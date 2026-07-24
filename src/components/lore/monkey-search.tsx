"use client";
import { useState } from "react";
import { Search, Dices, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FEATURED_TOKEN_IDS } from "@/lib/mock/lore";

export function MonkeySearch({
  onSearch,
  loading,
}: {
  onSearch: (tokenId: number) => void;
  loading: boolean;
}) {
  const [value, setValue] = useState("");

  const submit = () => {
    const id = parseInt(value.replace(/\D/g, ""), 10);
    if (!isNaN(id) && id > 0) onSearch(id);
  };

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-text-faint" />
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Enter Monkey #ID, e.g. 1442"
            className="pl-10 h-12 text-sm rounded-xl"
          />
        </div>
        <Button size="lg" onClick={submit} disabled={loading} className="gap-2">
          {loading ? <Loader2 className="size-4 animate-spin" /> : <Dices className="size-4" />}
          {loading ? "Generating…" : "Generate Lore"}
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-3">
        <span className="text-xs text-text-faint font-mono">Trending:</span>
        {FEATURED_TOKEN_IDS.map((id) => (
          <button
            key={id}
            onClick={() => onSearch(id)}
            className="rounded-full border border-border-glass px-2.5 py-1 text-xs font-mono text-text-muted hover:text-banana hover:border-banana/40 transition-colors cursor-pointer"
          >
            #{id}
          </button>
        ))}
      </div>
    </div>
  );
}
