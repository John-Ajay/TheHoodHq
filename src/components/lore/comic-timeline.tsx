"use client";
import { LoreProfile, FACTION_COLORS } from "@/lib/types/monkey";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PixelFrame } from "@/components/ui/pixel-frame";
import { PixelAvatar } from "./pixel-avatar";
import { motion } from "framer-motion";
import { BookImage } from "lucide-react";

const tagLabel: Record<string, string> = {
  origin: "Origin",
  conflict: "Conflict",
  alliance: "Alliance",
  discovery: "Discovery",
  trade: "Trade",
  mission: "Mission",
};

export function ComicTimeline({ profile }: { profile: LoreProfile }) {
  const faction = FACTION_COLORS[profile.faction];

  return (
    <Card>
      <CardHeader className="flex-row items-center gap-2 space-y-0">
        <BookImage className="size-4 text-banana" />
        <CardTitle>Story Progression</CardTitle>
      </CardHeader>
      <CardDescription className="px-5 -mt-1 mb-2">
        Comic-style pages generated from {profile.name}&apos;s daily lore updates.
      </CardDescription>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5 pt-2">
        {profile.timeline.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
          >
            <PixelFrame color={faction.badge} className="h-full">
              <div className="h-full rounded-xl border border-border-glass bg-gradient-to-b from-white/[0.04] to-transparent p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{ color: faction.accent, background: `${faction.accent}1A` }}
                  >
                    {tagLabel[event.tag]}
                  </span>
                  <span className="text-[10px] font-mono text-text-faint">Day {event.day}</span>
                </div>
                <PixelAvatar seed={event.day + profile.tokenId} accent={faction.accent} size={72} className="mx-auto opacity-80" />
                <div>
                  <p className="text-sm font-semibold text-text-primary leading-tight">{event.title}</p>
                  <p className="text-xs text-text-muted mt-1.5 leading-relaxed">{event.body}</p>
                </div>
              </div>
            </PixelFrame>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
