/**
 * Biriyani packages, taken from the 2026 Chicken and Mutton menu cards.
 * Fallback only: the live packages come from the ARK Website Editor app (lib/liveMenu.ts).
 * Like the rest of the site, prices are intentionally NOT listed here.
 */
type Tier = "silver" | "gold" | "platinum";

export type PackageItem = {
  name: string;
  /** choices or detail shown under the name */
  detail?: string;
  /** not in the package below this one */
  extra?: boolean;
};

export type MenuPackage = {
  id: string;
  /** "chicken", "mutton" or "veg" */
  meat: string;
  name: string;
  summary: string;
  recommended: boolean;
  items: PackageItem[];
};

export const meats: { id: string; label: string; photo: { src: string; alt: string } }[] = [
  {
    id: "chicken",
    label: "Chicken",
    photo: { src: "/gallery/chicken-biriyani-leaf.webp", alt: "Chicken biriyani with sides on a banana leaf" },
  },
  {
    id: "mutton",
    label: "Mutton",
    photo: { src: "/gallery/mutton-biriyani-leaf.webp", alt: "Mutton biriyani on a banana leaf" },
  },
  {
    id: "veg",
    label: "Vegetarian",
    photo: { src: "/gallery/banquet-feast.webp", alt: "A banana leaf feast laid out for guests" },
  },
];

const sweet: PackageItem = { name: "Sweet", detail: "Pineapple Kesari or Bread Halwa" };
const sides: PackageItem = { name: "Onion Raitha & Brinjal Pachadi" };
const starter: PackageItem = { name: "Chicken 65 or Chicken Masala" };
const service: PackageItem = { name: "Water bottle, banana leaf & service" };

const tiers: { tier: Tier; label: string; summary: string; items: (biriyani: PackageItem) => PackageItem[] }[] = [
  {
    tier: "silver",
    label: "Package 1",
    summary: "The essentials: biriyani, sides and a sweet.",
    items: (b) => [b, sweet, sides, { name: "Ice Cream" }, service],
  },
  {
    tier: "gold",
    label: "Package 2",
    summary: "Everything in Package 1, plus a chicken dish on every leaf.",
    items: (b) => [b, { ...starter, extra: true }, sweet, sides, { name: "Ice Cream" }, service],
  },
  {
    tier: "platinum",
    label: "Package 3",
    summary: "Everything in Package 2, with curd rice and a bigger dessert course.",
    items: (b) => [
      b,
      starter,
      sweet,
      sides,
      { name: "Curd Rice with Pickle", extra: true },
      { name: "Fruit Salad", extra: true },
      { name: "Abukatta Ice Cream", extra: true },
      service,
    ],
  },
];

export const packages: MenuPackage[] = meats.slice(0, 2).flatMap((m) =>
  tiers.map((t) => ({
    id: `package:${m.id}-${t.tier}`,
    meat: m.id,
    recommended: t.tier === "gold",
    name: `${m.label} ${t.label}`,
    summary: t.summary,
    items: t.items({ name: `${m.label} Biriyani`, detail: "Cooked over firewood" }),
  })),
);

export const isPackage = (id: string) => id.startsWith("package:");

export const packageTerms = [
  "Packages are for 100 guests and above.",
  "Transport and service are charged extra below 200 guests.",
  "Buffet setup, table frills and leaf cleaning are extra.",
];
