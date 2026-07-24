"use client";
import { useState } from "react";
import { GraduationCap, CheckCircle2, Circle, Award, Bookmark, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const LESSONS = [
  { id: "l1", title: "What is Robinhood Chain", minutes: 4, done: true, category: "Basics" },
  { id: "l2", title: "Setting up your first wallet", minutes: 6, done: true, category: "Basics" },
  { id: "l3", title: "Bridging assets to RHC", minutes: 8, done: true, category: "Basics" },
  { id: "l4", title: "Understanding gas fees", minutes: 5, done: false, category: "Basics" },
  { id: "l5", title: "How to mint your first NFT", minutes: 7, done: false, category: "NFTs" },
  { id: "l6", title: "NFT basics: standards & metadata", minutes: 6, done: false, category: "NFTs" },
  { id: "l7", title: "Wallet security essentials", minutes: 9, done: false, category: "Security" },
  { id: "l8", title: "Spotting phishing & scam contracts", minutes: 6, done: false, category: "Security" },
  { id: "l9", title: "Developer resources & RPC setup", minutes: 10, done: false, category: "Developer" },
  { id: "l10", title: "Ecosystem projects on RHC", minutes: 5, done: false, category: "Ecosystem" },
];

const BADGES = [
  { name: "First Steps", earned: true, accent: "#F5B942" },
  { name: "Wallet Secured", earned: true, accent: "#3DDC97" },
  { name: "Bridge Runner", earned: true, accent: "#4FC3F7" },
  { name: "Mint Master", earned: false, accent: "#7C5CFF" },
  { name: "Security Sentinel", earned: false, accent: "#FF5C7A" },
  { name: "Chain Builder", earned: false, accent: "#F5B942" },
];

export default function AcademyPage() {
  const [query, setQuery] = useState("");
  const completed = LESSONS.filter((l) => l.done).length;
  const pct = Math.round((completed / LESSONS.length) * 100);
  const filtered = LESSONS.filter((l) => l.title.toLowerCase().includes(query.toLowerCase()));
  const categories = Array.from(new Set(filtered.map((l) => l.category)));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
      <div className="flex items-center gap-2 text-xs font-mono text-rose mb-3">
        <GraduationCap className="size-3.5" />
        MODULE 05 — ROBINHOOD CHAIN ACADEMY
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
        Learn the chain, <span className="text-gradient-banana">earn the badges</span>.
      </h1>
      <p className="text-text-muted mt-2.5 max-w-xl text-sm sm:text-base">
        A beginner-to-builder roadmap for Robinhood Chain — with quizzes, certificates, and progress
        that follows your wallet.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-7">
        <Card className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium">Your roadmap progress</p>
            <span className="text-xs font-mono text-text-muted">{completed}/{LESSONS.length} lessons</span>
          </div>
          <Progress value={pct} />
          <p className="text-xs text-text-faint mt-2">{pct}% complete · Certificate unlocks at 100%</p>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-2">
            <Award className="size-4 text-banana" />
            <p className="text-sm font-medium">Badges earned</p>
          </div>
          <p className="font-display text-2xl font-bold mt-2">{BADGES.filter((b) => b.earned).length}/{BADGES.length}</p>
        </Card>
      </div>

      <div className="relative max-w-sm mt-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-text-faint" />
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search lessons…" className="pl-9" />
      </div>

      <div className="flex flex-col gap-6 mt-5">
        {categories.map((cat) => (
          <div key={cat}>
            <h3 className="font-display text-sm font-semibold text-text-primary mb-2.5">{cat}</h3>
            <div className="flex flex-col gap-2">
              {filtered.filter((l) => l.category === cat).map((l) => (
                <Card key={l.id} className="flex items-center justify-between px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    {l.done ? <CheckCircle2 className="size-4 text-mint" /> : <Circle className="size-4 text-text-faint" />}
                    <div>
                      <p className="text-sm font-medium">{l.title}</p>
                      <p className="text-xs text-text-faint">{l.minutes} min · Interactive</p>
                    </div>
                  </div>
                  <button className="text-text-faint hover:text-banana transition-colors cursor-pointer">
                    <Bookmark className="size-4" />
                  </button>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="font-display text-lg font-semibold mb-3">Badges</h3>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {BADGES.map((b) => (
            <Card key={b.name} className={`p-3 flex flex-col items-center text-center gap-2 ${!b.earned && "opacity-40"}`}>
              <span
                className="size-10 rounded-xl flex items-center justify-center"
                style={{ background: `${b.accent}22`, border: `1px solid ${b.accent}44` }}
              >
                <Award className="size-5" style={{ color: b.accent }} />
              </span>
              <p className="text-[11px] font-medium leading-tight">{b.name}</p>
            </Card>
          ))}
        </div>
      </div>

      <Card className="mt-8 p-5 flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="text-sm font-medium">Completion Certificate</p>
          <p className="text-xs text-text-muted mt-0.5">Finish all lessons to mint your Academy certificate on-chain.</p>
        </div>
        <Badge variant="rose">{pct}% complete</Badge>
      </Card>
    </div>
  );
}
