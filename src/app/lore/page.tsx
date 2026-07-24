"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpenText, Wand2 } from "lucide-react";
import { MonkeySearch } from "@/components/lore/monkey-search";
import { LoreSkeleton } from "@/components/lore/lore-skeleton";
import { LoreProfileCard } from "@/components/lore/lore-profile-card";
import { RelationsPanel } from "@/components/lore/relations-panel";
import { ComicTimeline } from "@/components/lore/comic-timeline";
import { MissionCard, LoreActionsBar } from "@/components/lore/lore-actions";
import { generateLoreProfile } from "@/lib/mock/lore";
import { LoreProfile } from "@/lib/types/monkey";
import { PixelAvatar } from "@/components/lore/pixel-avatar";
import { FACTION_COLORS } from "@/lib/types/monkey";

export default function LoreEnginePage() {
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<LoreProfile | null>(null);

  const handleSearch = async (tokenId: number) => {
    setLoading(true);
    setProfile(null);
    // NOTE: mock latency simulating an AI generation call.
    // Swap for a real OpenAI-compatible completion + Supabase cache lookup here.
    await new Promise((r) => setTimeout(r, 1100));
    setProfile(generateLoreProfile(tokenId));
    setLoading(false);
  };

  const handleContinue = () => {
    if (!profile) return;
    setProfile({
      ...profile,
      storyDay: profile.storyDay + 1,
      timeline: [
        {
          id: `evt-new-${profile.storyDay + 1}`,
          day: profile.storyDay + 1,
          title: "A new page unfolds",
          body: `${profile.name} pushes deeper into ${profile.district}, the ${profile.faction} watching from the static above.`,
          tag: "mission",
        },
        ...profile.timeline,
      ],
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
      <div className="flex items-center gap-2 text-xs font-mono text-banana mb-3">
        <BookOpenText className="size-3.5" />
        MODULE 01 — MONKEY LORE ENGINE
      </div>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Every monkey has a story.
            <br />
            <span className="text-gradient-banana">Generate yours.</span>
          </h1>
          <p className="text-text-muted mt-2.5 max-w-xl text-sm sm:text-base">
            Look up any MonkeyHood token to reveal an AI-generated backstory, faction ties, and a
            living comic timeline that updates daily.
          </p>
        </div>
        <div className="hidden lg:flex -space-x-4">
          {[1442, 88, 903].map((id) => (
            <PixelAvatar
              key={id}
              seed={id}
              accent={id === 1442 ? "#F5B942" : id === 88 ? "#7C5CFF" : "#3DDC97"}
              size={56}
              className="ring-2 ring-void"
            />
          ))}
        </div>
      </div>

      <div className="mt-7 rounded-2xl glass p-4 sm:p-5">
        <MonkeySearch onSearch={handleSearch} loading={loading} />
      </div>

      {loading && <LoreSkeleton />}

      {!loading && !profile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-10 flex flex-col items-center justify-center text-center py-16 rounded-2xl border border-dashed border-border-glass-strong"
        >
          <Wand2 className="size-8 text-text-faint mb-3" />
          <p className="text-text-primary font-medium">No lore generated yet</p>
          <p className="text-text-muted text-sm mt-1 max-w-sm">
            Enter a Monkey ID above, or connect your wallet to generate lore for the monkeys you own.
          </p>
        </motion.div>
      )}

      {!loading && profile && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-col gap-5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-1">
              <LoreProfileCard profile={profile} />
            </div>
            <div className="lg:col-span-2 flex flex-col gap-5">
              <div
                className="rounded-2xl glass p-5 border-l-2"
                style={{ borderLeftColor: FACTION_COLORS[profile.faction].accent }}
              >
                <h3 className="font-display text-sm font-semibold text-text-primary mb-2">Backstory</h3>
                <p className="text-sm text-text-muted leading-relaxed">{profile.backstory}</p>
              </div>
              <MissionCard profile={profile} />
            </div>
          </div>

          <RelationsPanel profile={profile} />
          <ComicTimeline profile={profile} />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl glass p-5">
            <div>
              <p className="text-sm font-medium text-text-primary">Keep {profile.name}&apos;s story alive</p>
              <p className="text-xs text-text-muted mt-0.5">Daily lore updates draw from on-chain activity and faction events.</p>
            </div>
            <LoreActionsBar profile={profile} onContinue={handleContinue} />
          </div>
        </motion.div>
      )}
    </div>
  );
}
