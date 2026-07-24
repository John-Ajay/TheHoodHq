export type Faction = "Canopy Syndicate" | "Rust Docks Union" | "Static Hollow" | "Free Branches" | "Exchange Cartel";

export type District = "Vine Quarter" | "Neon Canopy" | "Rust Docks" | "The Undergrove" | "Banana Exchange" | "Static Hollow";

export interface TimelineEvent {
  id: string;
  day: number;
  title: string;
  body: string;
  tag: "origin" | "conflict" | "alliance" | "discovery" | "trade" | "mission";
}

export interface LoreProfile {
  tokenId: number;
  name: string;
  district: District;
  faction: Faction;
  occupation: string;
  personality: string[];
  reputation: number; // 0-100
  friends: { tokenId: number; name: string }[];
  enemies: { tokenId: number; name: string }[];
  backstory: string;
  currentMission: string;
  timeline: TimelineEvent[];
  storyDay: number;
  traits: {
    background: string;
    fur: string;
    eyes: string;
    hood: string;
    hat: string;
    clothing: string;
    accessory: string;
    expression: string;
  };
}

export const FACTION_COLORS: Record<Faction, { accent: string; badge: "banana" | "violet" | "mint" | "rose" | "sky" }> = {
  "Canopy Syndicate": { accent: "#7C5CFF", badge: "violet" },
  "Rust Docks Union": { accent: "#3DDC97", badge: "mint" },
  "Static Hollow": { accent: "#FF5C7A", badge: "rose" },
  "Free Branches": { accent: "#F5B942", badge: "banana" },
  "Exchange Cartel": { accent: "#4FC3F7", badge: "sky" },
};
