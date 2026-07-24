import { LoreProfile, District, Faction } from "@/lib/types/monkey";

const districts: District[] = ["Vine Quarter", "Neon Canopy", "Rust Docks", "The Undergrove", "Banana Exchange", "Static Hollow"];
const factions: Faction[] = ["Canopy Syndicate", "Rust Docks Union", "Static Hollow", "Free Branches", "Exchange Cartel"];
const occupations = ["Vine Runner", "Banana Broker", "Circuit Smuggler", "District Enforcer", "Signal Priest", "Canopy Architect", "Static Mechanic", "Ledger Forger", "Fog Cartographer"];
const personalityBank = ["Reckless", "Calculating", "Loyal", "Paranoid", "Charismatic", "Stoic", "Chaotic", "Sardonic", "Devout", "Restless"];
const namePrefix = ["Kobo", "Zellan", "Rax", "Miko", "Thorne", "Vellum", "Dashi", "Grix", "Onyx", "Fennel", "Bramble", "Cass"];
const nameSuffix = ["vex", "ari", "ok", "und", "iss", "oro", "eth", "ux", "ani", "orn"];

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

const backstoryTemplates = [
  (name: string, district: District, faction: Faction, occ: string) =>
    `${name} was born in the scaffolding beneath ${district}, where the ${faction} first noticed a talent for reading the static between broadcasts. Trained as a ${occ}, ${name} learned early that survival meant trading favors faster than the tide turned.`,
  (name: string, district: District, faction: Faction, occ: string) =>
    `Before the blackout of Cycle 12, ${name} ran courier routes through ${district} for coin nobody could trace. The ${faction} recruited ${name} into the fold, reshaping a street ${occ} into something the district now watches carefully.`,
  (name: string, district: District, faction: Faction, occ: string) =>
    `${name} doesn't talk about the fire that took the old canopy nursery in ${district}. What's known is that the ${faction} took ${name} in that same season, and a ${occ}'s instincts were forged in the ash that followed.`,
];

const missionBank = [
  "Trace the source of the signal bleeding into Static Hollow's north relay.",
  "Broker a ceasefire between two vine-runner crews before the Exchange notices the gap in supply.",
  "Recover a ledger fragment rumored to expose the Syndicate's canopy tax records.",
  "Escort a defector out of Rust Docks before the tide-lock seals the causeway.",
  "Map the flooded tunnels beneath the Undergrove before the next collapse.",
];

function generateTimeline(seed: number, days: number) {
  const rand = seededRandom(seed + 99);
  const tags: Array<"origin" | "conflict" | "alliance" | "discovery" | "trade" | "mission"> = [
    "origin", "conflict", "alliance", "discovery", "trade", "mission",
  ];
  const titles: Record<string, string[]> = {
    origin: ["First steps into the district", "Marked by the faction"],
    conflict: ["Ambush at the causeway", "Standoff over disputed vines", "A debt called in"],
    alliance: ["A pact sealed in banana wine", "New allies from the Exchange"],
    discovery: ["Found the old signal relay", "Uncovered a forged ledger"],
    trade: ["Brokered a canopy resource deal", "Smuggled goods past the toll"],
    mission: ["Dispatched on a Syndicate errand", "Sent to scout Static Hollow"],
  };
  const events = [];
  for (let i = 0; i < Math.min(days, 6); i++) {
    const tag = pick(tags, rand);
    events.push({
      id: `evt-${seed}-${i}`,
      day: days - i,
      title: pick(titles[tag], rand),
      body: "The district's static logs recorded unusual movement — full account pending archival review by the Lore Engine.",
      tag,
    });
  }
  return events;
}

export function generateLoreProfile(tokenId: number): LoreProfile {
  const rand = seededRandom(tokenId * 7919 + 13);
  const district = pick(districts, rand);
  const faction = pick(factions, rand);
  const occupation = pick(occupations, rand);
  const name = `${pick(namePrefix, rand)}${pick(nameSuffix, rand)}`;
  const personality = Array.from(new Set([pick(personalityBank, rand), pick(personalityBank, rand), pick(personalityBank, rand)]));
  const storyDay = 40 + Math.floor(rand() * 260);
  const reputation = 35 + Math.floor(rand() * 60);

  const friendPool = [12, 45, 88, 231, 903, 1442, 2201, 3120].filter((n) => n !== tokenId);
  const enemyPool = [77, 512, 1090, 2745, 3999].filter((n) => n !== tokenId);

  return {
    tokenId,
    name,
    district,
    faction,
    occupation,
    personality,
    reputation,
    friends: friendPool.slice(0, 2 + Math.floor(rand() * 2)).map((id) => ({ tokenId: id, name: `${pick(namePrefix, seededRandom(id))}${pick(nameSuffix, seededRandom(id))}` })),
    enemies: enemyPool.slice(0, 1 + Math.floor(rand() * 2)).map((id) => ({ tokenId: id, name: `${pick(namePrefix, seededRandom(id))}${pick(nameSuffix, seededRandom(id))}` })),
    backstory: pick(backstoryTemplates, rand)(name, district, faction, occupation),
    currentMission: pick(missionBank, rand),
    timeline: generateTimeline(tokenId, storyDay),
    storyDay,
    traits: {
      background: pick(["Neon Fog", "Vine Overgrowth", "Rust Skyline", "Static Void", "Exchange Floor"], rand),
      fur: pick(["Charcoal", "Amber", "Moss", "Ash Grey", "Copper"], rand),
      eyes: pick(["Circuit Gold", "Void Black", "Static Blue", "Ember Red"], rand),
      hood: pick(["Canopy Cloak", "Rust Wrap", "Signal Veil", "None"], rand),
      hat: pick(["Broker's Cap", "Wired Crown", "None", "Scout Goggles"], rand),
      clothing: pick(["Patched Coveralls", "Syndicate Vest", "Dock Worker Jacket", "Ceremonial Wrap"], rand),
      accessory: pick(["Signal Pendant", "Trade Ledger", "Static Blade", "Vine Rope", "None"], rand),
      expression: pick(["Sly Grin", "Stone Cold", "Wide Alert", "Weary", "Amused"], rand),
    },
  };
}

export const FEATURED_TOKEN_IDS = [1442, 231, 903, 88, 2201, 45];
