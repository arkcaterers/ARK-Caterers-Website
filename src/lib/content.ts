import defaults from "@/content/defaults.json";

/**
 * Everything on the site that the ARK Website Editor app can change. The words in
 * src/content/defaults.json are shown until the first publish, and whenever
 * something is missing from the published copy.
 *
 * In titles, words between *stars* are shown in gold italics.
 */
export type Photo = { src: string; alt: string };
export type Review = { name: string; event: string; location: string; quote: string; rating: number };
export type GalleryItem = { id: string; photo: Photo; group: string; tall: boolean; home: boolean };

type Raw = Omit<typeof defaults, "reviews" | "gallery"> & { reviews: Review[]; gallery: GalleryItem[] };
export type SiteContent = Omit<Raw, "business"> & {
  business: Raw["business"] & { phoneHref: string; whatsappHref: string };
};

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arkcaterers.com";

/** What a new item looks like in the lists that start empty. */
const newItem: Record<string, unknown> = {
  reviews: { name: "", event: "", location: "", quote: "", rating: 5 },
  gallery: { id: "", photo: { src: "", alt: "" }, group: "", tall: false, home: false },
};
/** Fixed lists: they can be renamed, reordered and hidden, but nothing can be added. */
const fixed = new Set(["nav", "home"]);
/** The page can't be drawn without at least one of these. */
const neverEmpty = new Set(["services", "hero.words", "process.steps", "feast.courses"]);
/** An item without this is left out. */
const needed: Record<string, string> = { services: "title", faqs: "q", reviews: "quote", gallery: "photo.src" };

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const isPhoto = (v: unknown) => isObj(v) && "src" in v && "alt" in v;

/** Only pictures the site is allowed to load, so a bad address can't break a page. */
const PHOTO_HOSTS = ["https://firebasestorage.googleapis.com/v0/b/ark-caterers.firebasestorage.app/o/", "https://images.unsplash.com/"];
export const goodPhoto = (src: string) => /^\/[\w./-]+$/.test(src) || PHOTO_HOSTS.some((h) => src.startsWith(h));
const goodLink = (s: string) => /^(\/(?!\/)|https:\/\/)/.test(s);

function blank(v: unknown): unknown {
  if (typeof v === "string") return "";
  if (typeof v === "boolean") return false;
  if (typeof v === "number") return v;
  if (Array.isArray(v)) return [];
  return Object.fromEntries(Object.entries(v as Obj).map(([k, x]) => [k, blank(x)]));
}

/** The published value where it has the right shape, otherwise the built-in one. */
function merge(base: unknown, live: unknown, path: string): unknown {
  if (Array.isArray(base)) {
    if (!Array.isArray(live)) return base;
    if (fixed.has(path)) {
      const items = base as Obj[];
      const known = live.filter(isObj).filter((x, i, all) => items.some((b) => b.id === x.id) && all.findIndex((y) => y.id === x.id) === i);
      return [
        ...known.map((x) => merge(items.find((b) => b.id === x.id), x, `${path}[]`)),
        ...items.filter((b) => !known.some((x) => x.id === b.id)),
      ];
    }
    const template = newItem[path] ?? blank(base[0] ?? "");
    let list = typeof template === "string" ? live.filter((x) => typeof x === "string" && x.trim()) : live.filter(isObj).map((x) => merge(template, x, `${path}[]`));
    const key = needed[path]?.split(".");
    if (key) list = list.filter((x) => key.reduce<unknown>((v, k) => (v as Obj)[k], x));
    return list.length || !neverEmpty.has(path) ? list : base;
  }
  if (isPhoto(base)) {
    const p = isObj(live) ? live : {};
    const src = typeof p.src === "string" ? p.src : "";
    // The photo behind a page title may be taken away; the others always show something.
    if (!src && isObj(live) && /Page\.photo$/.test(path)) return { src: "", alt: "" };
    if (!goodPhoto(src)) return base;
    return { src, alt: typeof p.alt === "string" ? p.alt : "" };
  }
  if (isObj(base)) {
    if (!isObj(live)) return base;
    return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, merge(v, live[k], path ? `${path}.${k}` : k)]));
  }
  if (typeof base !== typeof live) return base;
  if (path.startsWith("colors.")) return /^#[0-9a-f]{6}$/i.test(live as string) ? live : base;
  return live;
}

/** 10-digit Indian numbers get their country code. */
const digits = (s: string) => {
  const d = s.replace(/\D/g, "").replace(/^0+/, "");
  return d.length === 10 ? `91${d}` : d;
};

export function whatsappLink(site: SiteContent, message?: string) {
  const base = `https://wa.me/${digits(site.business.whatsapp)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * The first (maroon) brand colours. The app publishes them until someone picks
 * others, so they count as "not chosen" and the black and gold ones are used.
 */
const oldBrand: SiteContent["colors"] = {
  maroon: "#4a121d",
  burgundy: "#571a26",
  gold: "#ba914f",
  goldDeep: "#86622a",
  ivory: "#fff6e6",
  sand: "#f3e4c6",
};

export function buildSite(live: unknown): SiteContent {
  const c = merge(defaults, live, "") as SiteContent;
  c.colors = { ...c.colors };
  for (const k of Object.keys(oldBrand) as (keyof typeof oldBrand)[]) {
    if (c.colors[k].toLowerCase() === oldBrand[k]) c.colors[k] = defaults.colors[k];
  }
  const b = c.business;
  for (const k of ["instagram", "facebook", "youtube"] as const) if (!goodLink(b[k])) b[k] = "";
  if (!goodLink(c.announcement.link)) c.announcement.link = "";
  const spare = defaults.feast.lastPhoto;
  for (const s of c.services) {
    if (!s.photo.src) s.photo = s.homePhoto.src ? s.homePhoto : spare;
    if (!s.homePhoto.src) s.homePhoto = s.photo;
  }
  for (const d of c.feast.courses) if (!d.photo.src) d.photo = spare;
  for (const r of c.reviews) r.rating = Math.min(5, Math.max(1, Math.round(r.rating)));
  b.phoneHref = `tel:+${digits(b.phone)}`;
  b.whatsappHref = whatsappLink(c, b.whatsappMessage);
  return c;
}

/** Splits "Let's plan *your feast.*" into plain and highlighted parts. */
export const parts = (text: string) =>
  text
    .split("*")
    .map((t, i) => ({ text: t.trim(), accent: i % 2 === 1 }))
    .filter((p) => p.text);
export const plain = (text: string) => text.replaceAll("*", "");

/** JSON for a <script>: "<" is written so that text from the app can never end the tag. */
export const safeJson = (v: unknown) => JSON.stringify(v).replaceAll("<", "\\u003c");

/** Asks Unsplash for a sensible size; our own photos are resized by the site. */
export const sized = (src: string, w: number) => (src.startsWith("https://images.unsplash.com/") ? `${src}&w=${w}` : src);

/** Colours chosen in the app, for the Black & Gold palette. Nothing is added while they are the brand's own. */
export function colorCss(c: SiteContent["colors"]) {
  const d = defaults.colors;
  const both: string[] = [];
  const light: string[] = [];
  if (c.maroon !== d.maroon) {
    both.push(`--brand-maroon:${c.maroon}`);
    light.push(`--color-maroon:${c.maroon}`, `--color-maroon-900:color-mix(in oklab,${c.maroon} 82%,black)`);
    both.push(`--color-maroon-950:color-mix(in oklab,${c.maroon} 62%,black)`);
  }
  if (c.burgundy !== d.burgundy) light.push(`--color-burgundy:${c.burgundy}`);
  if (c.gold !== d.gold) both.push(`--color-gold:${c.gold}`, `--color-gold-light:color-mix(in oklab,${c.gold} 58%,white)`);
  if (c.burgundy !== d.burgundy) both.push(`--brand-burgundy:${c.burgundy}`);
  if (c.goldDeep !== d.goldDeep) light.push(`--color-gold-deep:${c.goldDeep}`);
  if (c.ivory !== d.ivory) light.push(`--color-ivory:${c.ivory}`, `--color-cream:color-mix(in oklab,${c.ivory} 55%,white)`);
  if (c.sand !== d.sand) light.push(`--color-sand:${c.sand}`, `--color-ivory-deep:${c.sand}`);
  return (both.length ? `html:not([data-palette="maroon"]){${both.join(";")}}` : "") + (light.length ? `html:not(.dark,[data-palette="maroon"]){${light.join(";")}}` : "");
}
