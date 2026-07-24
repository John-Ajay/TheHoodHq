"use client";
import { useState } from "react";
import { Sparkles, Wand2, Download, RefreshCcw, Shuffle, Heart, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PixelFrame } from "@/components/ui/pixel-frame";
import { PixelAvatar } from "@/components/lore/pixel-avatar";
import { useToastStore } from "@/lib/store/toast-store";

const STYLES = ["Pixel", "Anime", "Comic", "Cyberpunk", "Fantasy", "Streetwear", "Graffiti", "Neo Tokyo", "Noir", "Sci-Fi"];
const FORMATS = ["Wallpaper", "PFP", "Banner", "Poster", "Sticker", "Trading Card"];
const SUGGESTIONS = [
  "a monkey broker counting banana coins under neon signage",
  "vine runner leaping between rooftops at dusk, rain-slicked chrome",
  "static hollow priest surrounded by glitching signal ribbons",
];

const accents = ["#F5B942", "#7C5CFF", "#3DDC97", "#4FC3F7", "#FF5C7A"];

export default function ArtStudioPage() {
  const [prompt, setPrompt] = useState("");
  const [negPrompt, setNegPrompt] = useState("");
  const [style, setStyle] = useState("Cyberpunk");
  const [format, setFormat] = useState("PFP");
  const [generating, setGenerating] = useState(false);
  const [results, setResults] = useState<{ id: number; seed: number; accent: string }[]>([]);
  const push = useToastStore((s) => s.push);

  const generate = async () => {
    if (!prompt.trim()) {
      push("Add a prompt to generate artwork.", "error");
      return;
    }
    setGenerating(true);
    // NOTE: mock generation. Swap for an OpenAI-compatible image endpoint call here,
    // persisting outputs + prompt metadata to Supabase for the gallery/history views.
    await new Promise((r) => setTimeout(r, 1600));
    const batch = Array.from({ length: 4 }).map((_, i) => ({
      id: Date.now() + i,
      seed: Math.floor(Math.random() * 99999),
      accent: accents[Math.floor(Math.random() * accents.length)],
    }));
    setResults(batch);
    setGenerating(false);
    push("4 new pieces generated.", "success");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
      <div className="flex items-center gap-2 text-xs font-mono text-violet mb-3">
        <Sparkles className="size-3.5" />
        MODULE 03 — MONKEY AI ART STUDIO
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
        Create MonkeyHood-inspired <span className="text-gradient-violet">art</span>.
      </h1>
      <p className="text-text-muted mt-2.5 max-w-xl text-sm sm:text-base">
        Prompt your way to a wallpaper, PFP, or full trading card in the ecosystem&apos;s house style.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 mt-7">
        {/* Controls */}
        <Card className="p-5 h-fit lg:sticky lg:top-20">
          <label className="text-xs font-mono uppercase tracking-wide text-text-faint">Prompt</label>
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your monkey scene…"
            rows={3}
            className="mt-1.5 mb-2"
          />
          <div className="flex flex-wrap gap-1.5 mb-4">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setPrompt(s)}
                className="text-[11px] rounded-full border border-border-glass px-2.5 py-1 text-text-faint hover:text-banana hover:border-banana/40 transition-colors cursor-pointer"
              >
                {s.slice(0, 28)}…
              </button>
            ))}
          </div>

          <label className="text-xs font-mono uppercase tracking-wide text-text-faint">Negative Prompt</label>
          <Textarea
            value={negPrompt}
            onChange={(e) => setNegPrompt(e.target.value)}
            placeholder="blurry, extra limbs, watermark…"
            rows={2}
            className="mt-1.5 mb-4"
          />

          <label className="text-xs font-mono uppercase tracking-wide text-text-faint">Style</label>
          <div className="flex flex-wrap gap-1.5 mt-1.5 mb-4">
            {STYLES.map((s) => (
              <button
                key={s}
                onClick={() => setStyle(s)}
                className={`text-xs rounded-lg px-2.5 py-1.5 border cursor-pointer transition-colors ${
                  style === s ? "bg-violet/15 border-violet/40 text-[#B7A6FF]" : "border-border-glass text-text-muted hover:text-text-primary"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <label className="text-xs font-mono uppercase tracking-wide text-text-faint">Format</label>
          <div className="flex flex-wrap gap-1.5 mt-1.5 mb-5">
            {FORMATS.map((f) => (
              <button
                key={f}
                onClick={() => setFormat(f)}
                className={`text-xs rounded-lg px-2.5 py-1.5 border cursor-pointer transition-colors ${
                  format === f ? "bg-banana/15 border-banana/40 text-banana" : "border-border-glass text-text-muted hover:text-text-primary"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <Button onClick={generate} disabled={generating} variant="violet" size="lg" className="w-full gap-2">
            {generating ? <Loader2 className="size-4 animate-spin" /> : <Wand2 className="size-4" />}
            {generating ? "Rendering…" : "Generate Artwork"}
          </Button>
        </Card>

        {/* Results / gallery */}
        <div>
          {results.length === 0 && !generating && (
            <div className="flex flex-col items-center justify-center text-center py-20 rounded-2xl border border-dashed border-border-glass-strong">
              <Sparkles className="size-8 text-text-faint mb-3" />
              <p className="text-text-primary font-medium">Your gallery is empty</p>
              <p className="text-text-muted text-sm mt-1">Generate your first piece to see it here.</p>
            </div>
          )}

          {generating && (
            <div className="grid grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-2xl bg-gradient-to-br from-surface-2 via-surface-3 to-surface-2 bg-[length:200%_200%] animate-pulse" />
              ))}
            </div>
          )}

          {!generating && results.length > 0 && (
            <div className="grid grid-cols-2 gap-4">
              {results.map((r) => (
                <Card key={r.id} className="p-3 group">
                  <PixelFrame color="violet">
                    <div className="aspect-square rounded-xl overflow-hidden flex items-center justify-center bg-gradient-to-br from-white/[0.05] to-transparent">
                      <PixelAvatar seed={r.seed} accent={r.accent} size={160} />
                    </div>
                  </PixelFrame>
                  <div className="flex items-center justify-between mt-3">
                    <Badge variant="violet">{style}</Badge>
                    <div className="flex items-center gap-1">
                      <button className="size-7 flex items-center justify-center rounded-md text-text-faint hover:text-rose hover:bg-rose/10 cursor-pointer" onClick={() => push("Saved to favorites.", "success")}>
                        <Heart className="size-3.5" />
                      </button>
                      <button className="size-7 flex items-center justify-center rounded-md text-text-faint hover:text-text-primary hover:bg-white/10 cursor-pointer" onClick={() => push("Generating a variation…", "info")}>
                        <RefreshCcw className="size-3.5" />
                      </button>
                      <button className="size-7 flex items-center justify-center rounded-md text-text-faint hover:text-text-primary hover:bg-white/10 cursor-pointer" onClick={() => push("Remix started from this piece.", "info")}>
                        <Shuffle className="size-3.5" />
                      </button>
                      <button className="size-7 flex items-center justify-center rounded-md text-text-faint hover:text-banana hover:bg-banana/10 cursor-pointer" onClick={() => push("Download started.", "success")}>
                        <Download className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
