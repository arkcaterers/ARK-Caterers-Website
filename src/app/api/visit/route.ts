import { deviceOf, isBot, placeOf } from "@/lib/visitor";

/**
 * Keeps one Firestore document per visit (`visits/{id}`) for the Analytics screen of the
 * ARK Website Editor app. The page calls this when it opens, on every new page, every 30 seconds
 * while it is on screen, and when it is left. `firestore.rules` in the app's repository checks
 * every write; only people logged in to the app can read them.
 *
 * Only the live website counts. To test, set VISITS_SOURCE to the Firestore emulator.
 */
const DATABASE =
  process.env.VISITS_SOURCE ??
  (process.env.VERCEL_ENV === "production" ? "https://firestore.googleapis.com/v1/projects/ark-caterers/databases/(default)/documents" : null);
const NAME = "projects/ark-caterers/databases/(default)/documents/visits/";

const ID = /^[0-9a-f-]{36}$/;
const PATH = /^\/[a-z0-9/-]{0,79}$/;

// Many phones share one address, so the limit is generous.
let hits = new Map<string, number>();
let minute = 0;
function tooMany(ip: string) {
  const now = Math.floor(Date.now() / 60_000);
  if (now !== minute) [hits, minute] = [new Map(), now];
  const n = (hits.get(ip) ?? 0) + 1;
  hits.set(ip, n);
  return n > 240;
}

type Value = string | number | boolean;
const field = (v: Value) => (typeof v === "string" ? { stringValue: v } : typeof v === "number" ? { integerValue: `${v}` } : { booleanValue: v });

async function write(id: string, isNew: boolean, data: Record<string, Value>) {
  const times = isNew ? ["startedAt", "lastSeen"] : ["lastSeen"];
  const r = await fetch(`${DATABASE}:commit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      writes: [
        {
          update: { name: NAME + id, fields: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, field(v)])) },
          ...(isNew ? {} : { updateMask: { fieldPaths: Object.keys(data) } }),
          updateTransforms: times.map((fieldPath) => ({ fieldPath, setToServerValue: "REQUEST_TIME" })),
          currentDocument: { exists: !isNew },
        },
      ],
    }),
    signal: AbortSignal.timeout(6000),
  });
  return r.ok;
}

export async function POST(request: Request) {
  const h = request.headers;
  const ua = h.get("user-agent") ?? "";
  if (!DATABASE || isBot(ua) || !["same-origin", null].includes(h.get("sec-fetch-site"))) return Response.json({ ok: false });
  if (tooMany(h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown")) return Response.json({ ok: false }, { status: 429 });

  let b: Record<string, unknown> | null;
  try {
    b = await request.json();
  } catch {
    b = null;
  }
  const { id, visitor, page, views } = b ?? {};
  if (typeof id !== "string" || !ID.test(id) || typeof visitor !== "string" || !ID.test(visitor) || typeof page !== "string" || !PATH.test(page) || !Number.isInteger(views)) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const now = { page, views: Math.min(Math.max(views as number, 1), 1000), live: b!.live === true };
  const start = () => write(id, true, { visitor, first: b!.first === true, ...now, ...deviceOf(ua, b!.touch === true), ...placeOf(h) });
  try {
    // The first call can get lost, or arrive after the second one.
    const ok = b!.started === true ? (await write(id, false, now)) || (await start()) : (await start()) || (await write(id, false, now));
    if (!ok) console.error("Visit not saved");
    return Response.json({ ok });
  } catch (e) {
    console.error("Visit not saved", e);
    return Response.json({ ok: false });
  }
}
