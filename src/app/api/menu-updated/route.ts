import { revalidateTag } from "next/cache";
import { MENU_TAG } from "@/lib/liveMenu";

/** The app calls this right after publishing, so the next visitor sees the new menu. It only re-reads public data. */
export async function POST() {
  revalidateTag(MENU_TAG, { expire: 0 });
  return Response.json({ ok: true });
}
