"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpenText,
  Landmark,
  Sparkles,
  ScanSearch,
  GraduationCap,
  Trophy,
  Settings,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/lore", label: "Lore Engine", icon: BookOpenText, accent: "banana" },
  { href: "/treasury", label: "Treasury Intel", icon: Landmark, accent: "mint" },
  { href: "/studio", label: "AI Art Studio", icon: Sparkles, accent: "violet" },
  { href: "/traits", label: "Trait Explorer", icon: ScanSearch, accent: "sky" },
  { href: "/academy", label: "RHC Academy", icon: GraduationCap, accent: "rose" },
];

const secondaryNav = [
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/settings", label: "Settings", icon: Settings },
];

const accentDot: Record<string, string> = {
  banana: "bg-banana",
  mint: "bg-mint",
  violet: "bg-violet",
  sky: "bg-sky",
  rose: "bg-rose",
};

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col glass border-r border-border-glass px-3 py-4">
      <div className="flex items-center justify-between px-2 mb-6">
        <Link href="/" className="flex items-center gap-2.5" onClick={onNavigate}>
          <span className="relative flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-banana to-violet">
            <span className="size-3 rounded-[2px] bg-void" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            Monkey<span className="text-gradient-banana">HQ</span>
          </span>
        </Link>
        <button onClick={onNavigate} className="lg:hidden text-text-muted cursor-pointer">
          <X className="size-5" />
        </button>
      </div>

      <nav className="flex flex-col gap-1">
        <p className="px-3 pb-1 text-[10px] font-mono uppercase tracking-widest text-text-faint">
          Ecosystem
        </p>
        {nav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-white/[0.07] text-text-primary"
                  : "text-text-muted hover:text-text-primary hover:bg-white/[0.04]"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-gradient-to-b from-banana to-violet" />
              )}
              <Icon className="size-4 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.accent && (
                <span className={cn("size-1.5 rounded-full", accentDot[item.accent], active ? "opacity-100" : "opacity-40")} />
              )}
            </Link>
          );
        })}

        <p className="px-3 pb-1 pt-5 text-[10px] font-mono uppercase tracking-widest text-text-faint">
          You
        </p>
        {secondaryNav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-white/[0.07] text-text-primary" : "text-text-muted hover:text-text-primary hover:bg-white/[0.04]"
              )}
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-4">
        <div className="rounded-xl border border-border-glass bg-white/[0.02] p-3.5">
          <p className="text-xs font-medium text-text-primary">Robinhood Chain</p>
          <p className="text-[11px] text-text-muted mt-0.5">Testnet · Block #4,281,902</p>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-glow-pulse rounded-full bg-mint" />
              <span className="relative inline-flex size-1.5 rounded-full bg-mint" />
            </span>
            <span className="text-[11px] text-mint font-mono">Network live</span>
          </div>
        </div>
      </div>
    </div>
  );
}
