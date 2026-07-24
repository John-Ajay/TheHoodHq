"use client";
import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Sparkles, Share2, FileDown, Loader2 } from "lucide-react";
import { useToastStore } from "@/lib/store/toast-store";
import { LoreProfile } from "@/lib/types/monkey";

export function MissionCard({ profile }: { profile: LoreProfile }) {
  return (
    <Card>
      <CardHeader className="flex-row items-center gap-2 space-y-0">
        <Target className="size-4 text-sky" />
        <CardTitle>Active Mission</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-text-primary leading-relaxed">{profile.currentMission}</p>
        <div className="mt-4 flex items-center gap-2 text-xs text-text-faint font-mono">
          <span className="size-1.5 rounded-full bg-sky animate-glow-pulse" />
          Mission log updates daily at 00:00 UTC
        </div>
      </CardContent>
    </Card>
  );
}

export function LoreActionsBar({ profile, onContinue }: { profile: LoreProfile; onContinue: () => void }) {
  const [continuing, setContinuing] = useState(false);
  const push = useToastStore((s) => s.push);

  const handleContinue = async () => {
    setContinuing(true);
    await new Promise((r) => setTimeout(r, 1400));
    setContinuing(false);
    onContinue();
    push(`Day ${profile.storyDay + 1} added to ${profile.name}'s story.`, "success");
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button onClick={handleContinue} disabled={continuing} className="gap-2">
        {continuing ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
        {continuing ? "Writing next page…" : "Continue Story"}
      </Button>
      <Button variant="outline" onClick={() => push("Story page copied as image to your clipboard.", "success")} className="gap-2">
        <Share2 className="size-4" />
        Share as Image
      </Button>
      <Button variant="outline" onClick={() => push("Exporting full lore dossier as PDF…", "info")} className="gap-2">
        <FileDown className="size-4" />
        Export PDF
      </Button>
    </div>
  );
}
