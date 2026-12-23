import { revalidateTag } from "next/cache";
import { MENU_TAG } from "@/lib/liveMenu";
import { SITE_TAG } from "@/lib/liveSite";

/** The app calls this right after publishing, so the next visitor sees the new site. It only re-reads public data. */
export async function POST() {
  revalidateTag(MENU_TAG, { expire: 0 });
  revalidateTag(SITE_TAG, { expire: 0 });
  return Response.json({ ok: true });
}
