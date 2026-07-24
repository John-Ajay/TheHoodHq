"use client";
import { LoreProfile } from "@/lib/types/monkey";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, Swords } from "lucide-react";

export function RelationsPanel({ profile }: { profile: LoreProfile }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <Card>
        <CardHeader className="flex-row items-center gap-2 space-y-0">
          <Users className="size-4 text-mint" />
          <CardTitle>Allies</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {profile.friends.map((f) => (
            <div key={f.tokenId} className="flex items-center justify-between rounded-lg bg-white/[0.03] border border-border-glass px-3 py-2">
              <span className="text-sm font-medium">{f.name}</span>
              <span className="text-xs font-mono text-text-faint">#{f.tokenId}</span>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex-row items-center gap-2 space-y-0">
          <Swords className="size-4 text-rose" />
          <CardTitle>Rivals</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {profile.enemies.map((f) => (
            <div key={f.tokenId} className="flex items-center justify-between rounded-lg bg-white/[0.03] border border-border-glass px-3 py-2">
              <span className="text-sm font-medium">{f.name}</span>
              <span className="text-xs font-mono text-text-faint">#{f.tokenId}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
