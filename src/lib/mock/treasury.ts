export const TREASURY_GROWTH = [
  { month: "Feb", value: 2.9 },
  { month: "Mar", value: 3.1 },
  { month: "Apr", value: 3.0 },
  { month: "May", value: 3.6 },
  { month: "Jun", value: 3.9 },
  { month: "Jul", value: 4.1 },
  { month: "Aug", value: 3.8 },
  { month: "Sep", value: 4.3 },
  { month: "Oct", value: 4.5 },
  { month: "Nov", value: 4.6 },
  { month: "Dec", value: 4.7 },
  { month: "Jan", value: 4.82 },
];

export const ALLOCATION = [
  { name: "ETH", value: 46, color: "#7C5CFF" },
  { name: "Stablecoins", value: 28, color: "#3DDC97" },
  { name: "RHC Token", value: 16, color: "#F5B942" },
  { name: "Blue-chip NFTs", value: 10, color: "#4FC3F7" },
];

export const FUNDING_CATEGORIES = [
  { label: "Ecosystem Grants", pct: 34, color: "#F5B942" },
  { label: "Marketing", pct: 22, color: "#7C5CFF" },
  { label: "Dev Salaries", pct: 26, color: "#3DDC97" },
  { label: "Community Events", pct: 11, color: "#4FC3F7" },
  { label: "Reserve", pct: 7, color: "#FF5C7A" },
];

export const TRANSACTIONS = [
  { id: "tx-1", date: "Jul 22", desc: "Grant payout — Vine Runner tooling", amount: -18400, type: "expense" },
  { id: "tx-2", date: "Jul 20", desc: "Mint royalties settlement", amount: 62100, type: "income" },
  { id: "tx-3", date: "Jul 18", desc: "Community AMA bounty pool", amount: -6200, type: "expense" },
  { id: "tx-4", date: "Jul 15", desc: "Staking yield — RHC validator", amount: 9840, type: "income" },
  { id: "tx-5", date: "Jul 11", desc: "Marketing — district billboards", amount: -14200, type: "expense" },
  { id: "tx-6", date: "Jul 07", desc: "Secondary market royalties", amount: 41300, type: "income" },
  { id: "tx-7", date: "Jul 02", desc: "Dev grant — Trait Explorer v2", amount: -22000, type: "expense" },
];

export const PROPOSALS = [
  { id: "P-041", title: "Fund Season 2 comic arc production", status: "Active", votesFor: 68, votesAgainst: 12, quorum: 80 },
  { id: "P-040", title: "Reallocate 5% treasury to stablecoins", status: "Active", votesFor: 54, votesAgainst: 31, quorum: 80 },
  { id: "P-039", title: "Sponsor Rust Docks community meetup", status: "Passed", votesFor: 91, votesAgainst: 9, quorum: 80 },
  { id: "P-038", title: "Reduce marketing budget by 10%", status: "Rejected", votesFor: 22, votesAgainst: 71, quorum: 80 },
];

export const TREASURY_KPIS = {
  healthScore: 87,
  transparencyScore: 94,
  riskLevel: "Low",
  runwayMonths: 34,
};
