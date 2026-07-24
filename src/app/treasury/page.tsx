"use client";
import { Landmark, ShieldCheck, Eye, Gauge, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  TREASURY_GROWTH, ALLOCATION, FUNDING_CATEGORIES, TRANSACTIONS, PROPOSALS, TREASURY_KPIS,
} from "@/lib/mock/treasury";
import { formatUsd } from "@/lib/utils";

const statusColor: Record<string, "mint" | "banana" | "rose"> = {
  Active: "banana",
  Passed: "mint",
  Rejected: "rose",
};

export default function TreasuryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
      <div className="flex items-center gap-2 text-xs font-mono text-mint mb-3">
        <Landmark className="size-3.5" />
        MODULE 02 — TREASURY INTELLIGENCE CENTER
      </div>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Treasury, fully <span className="text-gradient-violet">transparent</span>.
          </h1>
          <p className="text-text-muted mt-2.5 max-w-xl text-sm sm:text-base">
            Live balances, AI-scored health, and every proposal the DAO has ever voted on.
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-text-faint font-mono uppercase">Live Balance</p>
          <p className="font-display text-3xl font-bold text-gradient-banana">$4,820,441</p>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-7">
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <Gauge className="size-4 text-mint" />
            <p className="text-xs text-text-muted">Health Score</p>
          </div>
          <p className="font-display text-2xl font-bold mt-2">{TREASURY_KPIS.healthScore}/100</p>
          <Progress value={TREASURY_KPIS.healthScore} className="mt-2" />
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <Eye className="size-4 text-sky" />
            <p className="text-xs text-text-muted">Transparency</p>
          </div>
          <p className="font-display text-2xl font-bold mt-2">{TREASURY_KPIS.transparencyScore}/100</p>
          <Progress value={TREASURY_KPIS.transparencyScore} className="mt-2" barClassName="from-sky to-mint" />
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-banana" />
            <p className="text-xs text-text-muted">Risk Level</p>
          </div>
          <p className="font-display text-2xl font-bold mt-2">{TREASURY_KPIS.riskLevel}</p>
          <p className="text-xs text-text-faint mt-2">Diversified across 4 asset classes</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <Landmark className="size-4 text-violet" />
            <p className="text-xs text-text-muted">Runway</p>
          </div>
          <p className="font-display text-2xl font-bold mt-2">{TREASURY_KPIS.runwayMonths} mo</p>
          <p className="text-xs text-text-faint mt-2">At current burn rate</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
        <Card className="lg:col-span-2 p-5">
          <CardHeader className="p-0 mb-4">
            <CardTitle>Historical Growth</CardTitle>
          </CardHeader>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREASURY_GROWTH} margin={{ left: -20, top: 10 }}>
                <defs>
                  <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F5B942" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#F5B942" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="month" stroke="#56546A" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#56546A" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}M`} />
                <Tooltip
                  contentStyle={{ background: "#121118", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }}
                  formatter={(v) => [`$${v}M`, "Treasury"]}
                />
                <Area type="monotone" dataKey="value" stroke="#F5B942" strokeWidth={2} fill="url(#growthFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <CardHeader className="p-0 mb-2">
            <CardTitle>Portfolio Allocation</CardTitle>
          </CardHeader>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ALLOCATION} dataKey="value" nameKey="name" innerRadius={45} outerRadius={68} paddingAngle={3}>
                  {ALLOCATION.map((a) => (
                    <Cell key={a.name} fill={a.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#121118", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-1.5 mt-2">
            {ALLOCATION.map((a) => (
              <div key={a.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ background: a.color }} />
                  {a.name}
                </div>
                <span className="font-mono text-text-muted">{a.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Tabs: Transactions / Proposals / Funding */}
      <div className="mt-7">
        <Tabs defaultValue="transactions">
          <TabsList>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="proposals">Governance</TabsTrigger>
            <TabsTrigger value="funding">Funding Categories</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="transactions" className="mt-4">
            <Card>
              <CardContent className="p-0">
                <div className="divide-y divide-border-glass">
                  {TRANSACTIONS.map((t) => (
                    <div key={t.id} className="flex items-center justify-between px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className={`flex size-8 items-center justify-center rounded-lg ${t.type === "income" ? "bg-mint/10 text-mint" : "bg-rose/10 text-rose"}`}>
                          {t.type === "income" ? <ArrowUpRight className="size-4" /> : <ArrowDownRight className="size-4" />}
                        </span>
                        <div>
                          <p className="text-sm font-medium">{t.desc}</p>
                          <p className="text-xs text-text-faint font-mono">{t.date}</p>
                        </div>
                      </div>
                      <span className={`font-mono text-sm font-medium ${t.type === "income" ? "text-mint" : "text-text-primary"}`}>
                        {t.amount > 0 ? "+" : ""}{formatUsd(t.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="proposals" className="mt-4">
            <div className="flex flex-col gap-3">
              {PROPOSALS.map((p) => {
                const total = p.votesFor + p.votesAgainst;
                const forPct = Math.round((p.votesFor / total) * 100);
                return (
                  <Card key={p.id} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-text-faint">{p.id}</span>
                        <p className="text-sm font-medium">{p.title}</p>
                      </div>
                      <Badge variant={statusColor[p.status]}>{p.status}</Badge>
                    </div>
                    <Progress value={forPct} barClassName="from-mint to-banana" />
                    <div className="flex justify-between text-xs text-text-faint mt-1.5 font-mono">
                      <span>{forPct}% for</span>
                      <span>{100 - forPct}% against</span>
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="funding" className="mt-4">
            <Card className="p-5">
              <div className="flex flex-col gap-4">
                {FUNDING_CATEGORIES.map((c) => (
                  <div key={c.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span>{c.label}</span>
                      <span className="font-mono text-text-muted">{c.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${c.pct}%`, background: c.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="mt-4">
            <Card className="p-5 border-l-2 border-l-banana">
              <p className="text-sm text-text-muted leading-relaxed">
                The treasury&apos;s stablecoin reserve grew 4 points this quarter, improving downside
                protection against ETH volatility. Grant spend velocity in Ecosystem Grants is trending
                8% above the 90-day average — worth a governance check-in before Q3 allocations lock.
                Overall diversification and a 34-month runway keep the health score in a strong band.
              </p>
              <p className="text-xs text-text-faint mt-3 font-mono">
                Generated by the Treasury AI · refreshed hourly · not financial advice
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
