import { cacheLife, cacheTag } from "next/cache";
import { goodPhoto } from "@/lib/content";
import { menu as builtInMenu, menuGroups, type Diet, type MenuCategory, type MenuGroup } from "@/data/menu";
import { packages as builtInPackages, packageTerms, type MenuPackage } from "@/data/packages";

/** Everything the site shows about food. There are never prices in here. */
export type SiteMenu = {
  groups: MenuGroup[];
  categories: MenuCategory[];
  packages: MenuPackage[];
  terms: string[];
};

export const MENU_TAG = "menu";

/** The copy the ARK Website Editor app publishes. Anyone may read it; only people logged in to the app can write it. */
const SOURCE =
  process.env.MENU_SOURCE ?? "https://firestore.googleapis.com/v1/projects/ark-caterers/databases/(default)/documents/public/menu";

/** Shown until the first publish from the app, and if the live menu can't be reached. */
const builtIn: SiteMenu = { groups: menuGroups, categories: builtInMenu, packages: builtInPackages, terms: packageTerms };

const text = (v: unknown) => (typeof v === "string" ? v : "");
const list = (v: unknown) => (Array.isArray(v) ? (v as Record<string, unknown>[]) : []);
/** A stock photo name or an uploaded photo; anything else shows the banana leaf. */
const photo = (v: unknown) => (typeof v === "string" && (/^\w+$/.test(v) || goodPhoto(v)) ? v : "bananaLeaf");
const diet = (v: unknown): Diet => (v === "veg" || v === "egg" ? v : "nonveg");

/** Checks the published menu, so a missing field can never break a page. */
function parse(json: string): SiteMenu | null {
  const d = JSON.parse(json) as Record<string, unknown>;
  const categories: MenuCategory[] = list(d.menu)
    .map((c) => ({
      id: text(c.id),
      image: photo(c.image),
      title: text(c.title),
      group: text(c.group),
      intro: text(c.intro),
      dishes: list(c.dishes)
        .filter((x) => text(x.name))
        .map((x) => ({
          name: text(x.name),
          description: text(x.description),
          diet: diet(x.diet),
          ...(text(x.note) ? { note: text(x.note) } : {}),
          ...(x.signature === true ? { signature: true } : {}),
        })),
    }))
    .filter((c) => c.id && c.title && c.dishes.length);
  if (!categories.length) return null;
  return {
    categories,
    groups: list(d.groups)
      .map((g) => ({ id: text(g.id), title: text(g.title), tagline: text(g.tagline), image: photo(g.image) }))
      .filter((g) => categories.some((c) => c.group === g.id)),
    packages: list(d.packages)
      .map((p) => ({
        id: text(p.id),
        meat: text(p.meat),
        name: text(p.name),
        summary: text(p.summary),
        recommended: p.recommended === true,
        items: list(p.items)
          .filter((i) => text(i.name))
          .map((i) => ({
            name: text(i.name),
            ...(text(i.detail) ? { detail: text(i.detail) } : {}),
            ...(i.extra === true ? { extra: true } : {}),
          })),
      }))
      .filter((p) => p.id && p.name),
    terms: Array.isArray(d.terms) ? d.terms.map(text).filter(Boolean) : [],
  };
}

/** The menu as last published. Kept for a minute, and refreshed at once when the app publishes. */
export async function getSiteMenu(): Promise<SiteMenu> {
  "use cache";
  cacheTag(MENU_TAG);
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });
  try {
    const r = await fetch(SOURCE, { signal: AbortSignal.timeout(6000) });
    // 404: nothing has been published yet
    if (!r.ok) return builtIn;
    const doc = (await r.json()) as { fields?: { json?: { stringValue?: string } } };
    const live = parse(doc.fields?.json?.stringValue ?? "{}");
    if (!live) console.error("The published menu has no dishes, showing the built-in one");
    return live ?? builtIn;
  } catch (e) {
    console.error("Live menu not reachable, showing the built-in one:", e);
    return builtIn;
  }
}
