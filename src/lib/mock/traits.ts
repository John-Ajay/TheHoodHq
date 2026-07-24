export interface TraitFilterGroup {
  key: string;
  label: string;
  options: { value: string; count: number }[];
}

export const TRAIT_FILTERS: TraitFilterGroup[] = [
  {
    key: "background",
    label: "Background",
    options: [
      { value: "Neon Fog", count: 1204 },
      { value: "Vine Overgrowth", count: 980 },
      { value: "Rust Skyline", count: 1122 },
      { value: "Static Void", count: 412 },
      { value: "Exchange Floor", count: 890 },
    ],
  },
  {
    key: "fur",
    label: "Fur",
    options: [
      { value: "Charcoal", count: 2100 },
      { value: "Amber", count: 1400 },
      { value: "Moss", count: 980 },
      { value: "Ash Grey", count: 1600 },
      { value: "Copper", count: 340 },
    ],
  },
  {
    key: "hood",
    label: "Hood",
    options: [
      { value: "Canopy Cloak", count: 780 },
      { value: "Rust Wrap", count: 640 },
      { value: "Signal Veil", count: 210 },
      { value: "None", count: 3200 },
    ],
  },
  {
    key: "expression",
    label: "Expression",
    options: [
      { value: "Sly Grin", count: 1890 },
      { value: "Stone Cold", count: 1420 },
      { value: "Wide Alert", count: 990 },
      { value: "Weary", count: 780 },
      { value: "Amused", count: 640 },
    ],
  },
];

export interface TraitNFT {
  tokenId: number;
  rarityRank: number;
  rarityScore: number;
  owner: string;
  lastSaleEth: number;
  accent: string;
  traits: { trait: string; value: string; rarityPct: number }[];
}

const accents = ["#F5B942", "#7C5CFF", "#3DDC97", "#4FC3F7", "#FF5C7A"];

export function generateTraitGrid(count = 24): TraitNFT[] {
  return Array.from({ length: count }).map((_, i) => {
    const tokenId = 1000 + i * 37 + 1;
    return {
      tokenId,
      rarityRank: i + 1,
      rarityScore: parseFloat((98.4 - i * 1.6 + Math.random() * 2).toFixed(2)),
      owner: `0x${(tokenId * 918273).toString(16).padStart(8, "0")}…${(tokenId * 331).toString(16).slice(0, 4)}`,
      lastSaleEth: parseFloat((0.8 + Math.random() * 4).toFixed(2)),
      accent: accents[i % accents.length],
      traits: [
        { trait: "Background", value: TRAIT_FILTERS[0].options[i % 5].value, rarityPct: parseFloat((2 + Math.random() * 8).toFixed(1)) },
        { trait: "Fur", value: TRAIT_FILTERS[1].options[i % 5].value, rarityPct: parseFloat((3 + Math.random() * 10).toFixed(1)) },
        { trait: "Hood", value: TRAIT_FILTERS[2].options[i % 4].value, rarityPct: parseFloat((1 + Math.random() * 6).toFixed(1)) },
        { trait: "Expression", value: TRAIT_FILTERS[3].options[i % 5].value, rarityPct: parseFloat((2 + Math.random() * 9).toFixed(1)) },
      ],
    };
  });
}
