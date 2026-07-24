import Link from "next/link";
import {
  BookOpenText, Landmark, Sparkles, ScanSearch, GraduationCap,
  ArrowUpRight, TrendingUp, Users, Coins, Activity,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PixelAvatar } from "@/components/lore/pixel-avatar";

const modules = [
  {
    href: "/lore",
    title: "Monkey Lore Engine",
    desc: "AI-generated backstories, factions, and living comic timelines for every token.",
    icon: BookOpenText,
    accent: "#F5B942",
    stat: "12,480 stories written",
  },
  {
    href: "/treasury",
    title: "Treasury Intelligence",
    desc: "Live balances, governance proposals, and AI-scored treasury health.",
    icon: Landmark,
    accent: "#3DDC97",
    stat: "$4.82M under management",
  },
  {
    href: "/studio",
    title: "AI Art Studio",
    desc: "Generate MonkeyHood-inspired wallpapers, PFPs, and trading cards.",
    icon: Sparkles,
    accent: "#7C5CFF",
    stat: "38,910 pieces generated",
  },
  {
    href: "/traits",
    title: "Trait Explorer",
    desc: "Search, filter, and compare rarity across the full collection.",
    icon: ScanSearch,
    accent: "#4FC3F7",
    stat: "10,000 monkeys indexed",
  },
  {
    href: "/academy",
    title: "Robinhood Chain Academy",
    desc: "Interactive tutorials from wallet setup to developer resources.",
    icon: GraduationCap,
    accent: "#FF5C7A",
    stat: "24 lessons · 6 badges",
  },
];

const stats = [
  { label: "Treasury Balance", value: "$4.82M", change: "+3.2%", icon: Coins },
  { label: "Holders", value: "6,204", change: "+128", icon: Users },
  { label: "Floor Price", value: "1.84 ETH", change: "+0.6%", icon: TrendingUp },
  { label: "Network Activity", value: "18.2K txns", change: "+9.4%", icon: Activity },
];

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
      <section className="relative overflow-hidden rounded-3xl glass p-8 sm:p-12">
        <div className="absolute -top-24 -right-24 size-72 rounded-full bg-violet/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-banana/10 blur-3xl" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <Badge variant="banana" className="mb-4">
              <span className="size-1.5 rounded-full bg-banana animate-glow-pulse" />
              Robinhood Chain · Live
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05]">
              The command center for the{" "}
              <span className="text-gradient-banana">MonkeyHood</span> ecosystem.
            </h1>
            <p className="text-text-muted mt-4 text-base leading-relaxed">
              Lore, treasury, art, rarity, and education — one premium hub for holders,
              builders, and the terminally online.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link
                href="/lore"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-banana to-banana-dim text-[#0A0A0E] px-5 h-11 text-sm font-semibold shadow-[0_8px_24px_-8px_rgba(245,185,66,0.6)] hover:-translate-y-0.5 transition-transform"
              >
                Generate your lore
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                href="/traits"
                className="inline-flex items-center gap-2 rounded-lg border border-border-glass-strong bg-white/[0.03] px-5 h-11 text-sm font-medium hover:bg-white/[0.07] transition-colors"
              >
                Explore traits
              </Link>
            </div>
          </div>
          <div className="hidden lg:grid grid-cols-3 gap-3">
            {[1442, 231, 903, 88, 2201, 45].map((id, i) => (
              <PixelAvatar
                key={id}
                seed={id}
                accent={["#F5B942", "#7C5CFF", "#3DDC97", "#4FC3F7", "#FF5C7A", "#F5B942"][i]}
                size={64}
                className="opacity-90"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {stats.map((s) => (
          <Card key={s.label} className="p-4">
            <div className="flex items-center justify-between">
              <s.icon className="size-4 text-text-faint" />
              <span className="text-xs font-mono text-mint">{s.change}</span>
            </div>
            <p className="font-display text-xl font-bold mt-3">{s.value}</p>
            <p className="text-xs text-text-muted mt-0.5">{s.label}</p>
          </Card>
        ))}
      </section>

      <section className="mt-10">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-xl font-semibold">Modules</h2>
          <span className="text-xs text-text-faint font-mono">5 active</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {modules.map((m) => (
            <Link key={m.href} href={m.href}>
              <Card className="group p-5 h-full transition-all duration-300 hover:-translate-y-1 hover:border-white/20 relative overflow-hidden">
                <div
                  className="absolute -top-10 -right-10 size-32 rounded-full blur-3xl opacity-20 group-hover:opacity-35 transition-opacity"
                  style={{ background: m.accent }}
                />
                <div className="relative flex items-start justify-between">
                  <span
                    className="flex size-10 items-center justify-center rounded-xl border"
                    style={{ background: `${m.accent}14`, borderColor: `${m.accent}33` }}
                  >
                    <m.icon className="size-5" style={{ color: m.accent }} />
                  </span>
                  <ArrowUpRight className="size-4 text-text-faint group-hover:text-text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="font-display font-semibold text-base mt-4">{m.title}</h3>
                <p className="text-sm text-text-muted mt-1.5 leading-relaxed">{m.desc}</p>
                <p className="text-xs font-mono text-text-faint mt-4">{m.stat}</p>
              </Card>
            </Link>
          ))}
          <Card className="p-5 h-full flex flex-col justify-center items-center text-center border-dashed">
            <p className="text-sm font-medium text-text-primary">More modules incoming</p>
            <p className="text-xs text-text-muted mt-1">Faction wars, breeding lab, and mobile companion app.</p>
          </Card>
        </div>
      </section>
    </div>
  );
}
