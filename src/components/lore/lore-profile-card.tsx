"use client";
import { LoreProfile, FACTION_COLORS } from "@/lib/types/monkey";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PixelFrame } from "@/components/ui/pixel-frame";
import { PixelAvatar } from "./pixel-avatar";
import { MapPin, Briefcase, Flag } from "lucide-react";

export function LoreProfileCard({ profile }: { profile: LoreProfile }) {
  const faction = FACTION_COLORS[profile.faction];

  return (
    <Card className="p-5 flex flex-col items-center text-center">
      <PixelFrame color={faction.badge}>
        <PixelAvatar seed={profile.tokenId} accent={faction.accent} size={160} />
      </PixelFrame>

      <h3 className="font-display text-xl font-bold mt-4">{profile.name}</h3>
      <p className="text-xs text-text-faint font-mono mt-0.5">Monkey #{profile.tokenId}</p>

      <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
        <Badge variant={faction.badge}>
          <Flag className="size-3" />
          {profile.faction}
        </Badge>
        <Badge variant="default">
          <MapPin className="size-3" />
          {profile.district}
        </Badge>
      </div>

      <div className="flex items-center gap-1.5 mt-2 text-xs text-text-muted">
        <Briefcase className="size-3.5" />
        {profile.occupation}
      </div>

      <div className="flex flex-wrap justify-center gap-1.5 mt-4">
        {profile.personality.map((p) => (
          <span key={p} className="rounded-full bg-white/[0.04] border border-border-glass px-2 py-0.5 text-[11px] text-text-muted">
            {p}
          </span>
        ))}
      </div>

      <div className="w-full mt-5 text-left">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-text-muted">Reputation</span>
          <span className="font-mono text-text-primary">{profile.reputation}/100</span>
        </div>
        <Progress value={profile.reputation} />
      </div>

      <div className="w-full mt-4 grid grid-cols-2 gap-2 text-left">
        <div className="rounded-lg bg-white/[0.03] border border-border-glass px-3 py-2">
          <p className="text-[10px] text-text-faint uppercase tracking-wide">Story Day</p>
          <p className="font-mono text-sm mt-0.5">{profile.storyDay}</p>
        </div>
        <div className="rounded-lg bg-white/[0.03] border border-border-glass px-3 py-2">
          <p className="text-[10px] text-text-faint uppercase tracking-wide">Traits</p>
          <p className="font-mono text-sm mt-0.5">8/8 revealed</p>
        </div>
      </div>
    </Card>
  );
}
