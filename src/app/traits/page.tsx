"use client";
import { useMemo, useState } from "react";
import { ScanSearch, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PixelFrame } from "@/components/ui/pixel-frame";
import { PixelAvatar } from "@/components/lore/pixel-avatar";
import { TRAIT_FILTERS, generateTraitGrid, TraitNFT } from "@/lib/mock/traits";
import { formatAddress } from "@/lib/utils";

const ALL_NFTS = generateTraitGrid(24);

export default function TraitExplorerPage() {
  const [query, setQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<TraitNFT | null>(null);

  const toggleFilter = (key: string, value: string) => {
    setActiveFilters((prev) => {
      const next = { ...prev };
      if (next[key] === value) delete next[key];
      else next[key] = value;
      return next;
    });
  };

  const filtered = useMemo(() => {
    return ALL_NFTS.filter((n) => {
      if (query && !String(n.tokenId).includes(query.replace("#", ""))) return false;
      return Object.entries(activeFilters).every(([key, value]) => {
        const label = key.charAt(0).toUpperCase() + key.slice(1);
        return n.traits.some((t) => t.trait === label && t.value === value);
      });
    });
  }, [query, activeFilters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
      <div className="flex items-center gap-2 text-xs font-mono text-sky mb-3">
        <ScanSearch className="size-3.5" />
        MODULE 04 — TRAIT EXPLORER
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
        Search the full <span className="text-gradient-violet">10,000</span>.
      </h1>
      <p className="text-text-muted mt-2.5 max-w-xl text-sm sm:text-base">
        Filter by trait, compare rarity, and inspect market history for any MonkeyHood token.
      </p>

      <div className="flex flex-col lg:flex-row gap-6 mt-7">
        {/* Filters */}
        <aside className="lg:w-64 shrink-0">
          <Card className="p-4 lg:sticky lg:top-20">
            <div className="flex items-center gap-2 mb-4">
              <SlidersHorizontal className="size-4 text-text-muted" />
              <span className="text-sm font-semibold">Filters</span>
              {Object.keys(activeFilters).length > 0 && (
                <button
                  onClick={() => setActiveFilters({})}
                  className="ml-auto text-xs text-rose hover:underline cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="flex flex-col gap-5">
              {TRAIT_FILTERS.map((group) => (
                <div key={group.key}>
                  <p className="text-xs font-mono uppercase tracking-wide text-text-faint mb-2">{group.label}</p>
                  <div className="flex flex-col gap-1">
                    {group.options.map((opt) => {
                      const active = activeFilters[group.key] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          onClick={() => toggleFilter(group.key, opt.value)}
                          className={`flex items-center justify-between rounded-md px-2 py-1.5 text-xs transition-colors cursor-pointer ${
                            active ? "bg-banana/15 text-banana" : "text-text-muted hover:bg-white/[0.05] hover:text-text-primary"
                          }`}
                        >
                          <span>{opt.value}</span>
                          <span className="font-mono text-text-faint">{opt.count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </aside>

        {/* Grid */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row gap-2.5 mb-5">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by token ID…"
              className="h-11 max-w-xs"
            />
            <div className="ml-auto flex items-center gap-2 text-xs text-text-muted font-mono">
              {filtered.length} results
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((n) => (
              <button key={n.tokenId} onClick={() => setSelected(n)} className="text-left cursor-pointer">
                <Card className="p-3 hover:-translate-y-1 hover:border-white/20 transition-all duration-300">
                  <PixelFrame color="sky" className="w-full">
                    <div className="w-full aspect-square flex items-center justify-center rounded-xl bg-white/[0.02]">
                      <PixelAvatar seed={n.tokenId} accent={n.accent} size={110} />
                    </div>
                  </PixelFrame>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm font-semibold font-mono">#{n.tokenId}</span>
                    <Badge variant="sky">Rank {n.rarityRank}</Badge>
                  </div>
                  <p className="text-xs text-text-faint mt-1">{n.lastSaleEth} ETH last sale</p>
                </Card>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Detail drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative w-full max-w-md h-full glass border-l border-border-glass overflow-y-auto p-6 animate-fade-up">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-text-muted hover:text-text-primary cursor-pointer"
            >
              <X className="size-5" />
            </button>

            <PixelFrame color="violet" className="mx-auto w-fit block">
              <div className="size-56 flex items-center justify-center rounded-2xl bg-white/[0.03]">
                <PixelAvatar seed={selected.tokenId} accent={selected.accent} size={180} />
              </div>
            </PixelFrame>

            <h2 className="font-display text-2xl font-bold mt-5">Monkey #{selected.tokenId}</h2>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="sky">Rarity Rank #{selected.rarityRank}</Badge>
              <Badge variant="default">Score {selected.rarityScore}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <Card className="p-3">
                <p className="text-[10px] uppercase text-text-faint tracking-wide">Owner</p>
                <p className="font-mono text-sm mt-1">{formatAddress(selected.owner, 6)}</p>
              </Card>
              <Card className="p-3">
                <p className="text-[10px] uppercase text-text-faint tracking-wide">Last Sale</p>
                <p className="font-mono text-sm mt-1">{selected.lastSaleEth} ETH</p>
              </Card>
            </div>

            <p className="text-xs font-mono uppercase tracking-wide text-text-faint mt-6 mb-2">Traits</p>
            <div className="flex flex-col gap-2">
              {selected.traits.map((t) => (
                <div key={t.trait} className="flex items-center justify-between rounded-lg bg-white/[0.03] border border-border-glass px-3 py-2.5">
                  <div>
                    <p className="text-[10px] text-text-faint uppercase">{t.trait}</p>
                    <p className="text-sm font-medium">{t.value}</p>
                  </div>
                  <span className="text-xs font-mono text-banana">{t.rarityPct}%</span>
                </div>
              ))}
            </div>

            <p className="text-xs font-mono uppercase tracking-wide text-text-faint mt-6 mb-2">Similar Monkeys</p>
            <div className="grid grid-cols-4 gap-2">
              {ALL_NFTS.slice(0, 4).map((n) => (
                <div key={n.tokenId} className="rounded-lg bg-white/[0.03] border border-border-glass p-2 flex items-center justify-center">
                  <PixelAvatar seed={n.tokenId} accent={n.accent} size={44} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
