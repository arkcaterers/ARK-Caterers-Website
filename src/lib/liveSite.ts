import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { buildSite, type SiteContent } from "@/lib/content";

export const SITE_TAG = "site";

/** The copy the ARK Website Editor app publishes. Anyone may read it; only people logged in to the app can write it. */
const SOURCE =
  process.env.SITE_SOURCE ?? "https://firestore.googleapis.com/v1/projects/ark-caterers/databases/(default)/documents/public/site";

/** The site's words, photos and colours as last published. Refreshed at once when the app publishes. */
export async function getSite(): Promise<SiteContent> {
  "use cache";
  cacheTag(SITE_TAG);
  cacheLife({ stale: 60, revalidate: 60, expire: 86400 });
  try {
    const r = await fetch(SOURCE, { signal: AbortSignal.timeout(6000) });
    // 404: nothing has been published yet
    if (!r.ok) return buildSite({});
    const doc = (await r.json()) as { fields?: { json?: { stringValue?: string } } };
    return buildSite(JSON.parse(doc.fields?.json?.stringValue ?? "{}"));
  } catch (e) {
    console.error("Published content not reachable, showing the built-in words:", e);
    return buildSite({});
  }
}

type PageKey = Extract<keyof SiteContent, `${string}Page`>;

/** Title and text for Google, for one page. */
export async function pageMetadata(key: PageKey, path: string): Promise<Metadata> {
  const { seoTitle, seoText } = (await getSite())[key];
  return { title: seoTitle, description: seoText, alternates: { canonical: path } };
}
