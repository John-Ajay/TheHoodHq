"use client";
import { Search, Bell, Menu } from "lucide-react";
import { WalletConnectButton } from "@/components/shared/wallet-connect-button";

export function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border-glass bg-void/70 backdrop-blur-xl px-4 lg:px-6">
      <button onClick={onMenuClick} className="lg:hidden text-text-muted cursor-pointer">
        <Menu className="size-5" />
      </button>

      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-text-faint" />
        <input
          placeholder="Search monkeys, traits, proposals…"
          className="h-9 w-full rounded-lg border border-border-glass bg-white/[0.03] pl-9 pr-3 text-sm outline-none placeholder:text-text-faint focus:border-banana/40 focus:bg-white/[0.05] transition-colors"
        />
        <kbd className="hidden md:block absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border-glass px-1.5 py-0.5 text-[10px] font-mono text-text-faint">
          ⌘K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button className="relative flex size-9 items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-white/[0.06] transition-colors cursor-pointer">
          <Bell className="size-4" />
          <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-rose" />
        </button>
        <WalletConnectButton />
      </div>
    </header>
  );
}
