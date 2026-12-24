/** What the website may know about a visitor: roughly where, and on what. No name, no IP address. */

const INDIAN_STATES: Record<string, string> = {
  AN: "Andaman and Nicobar", AP: "Andhra Pradesh", AR: "Arunachal Pradesh", AS: "Assam", BR: "Bihar", CG: "Chhattisgarh", CH: "Chandigarh",
  CT: "Chhattisgarh", DH: "Dadra and Nagar Haveli", DL: "Delhi", GA: "Goa", GJ: "Gujarat", HP: "Himachal Pradesh", HR: "Haryana", JH: "Jharkhand",
  JK: "Jammu and Kashmir", KA: "Karnataka", KL: "Kerala", LA: "Ladakh", LD: "Lakshadweep", MH: "Maharashtra", ML: "Meghalaya", MN: "Manipur",
  MP: "Madhya Pradesh", MZ: "Mizoram", NL: "Nagaland", OD: "Odisha", OR: "Odisha", PB: "Punjab", PY: "Puducherry", RJ: "Rajasthan", SK: "Sikkim",
  TG: "Telangana", TN: "Tamil Nadu", TR: "Tripura", TS: "Telangana", UK: "Uttarakhand", UP: "Uttar Pradesh", UT: "Uttarakhand", WB: "West Bengal",
};

/** Vercel works the place out from the internet connection, so it is the area and not an address. */
export function placeOf(h: Headers) {
  const code = h.get("x-vercel-ip-country") ?? "";
  const region = h.get("x-vercel-ip-country-region") ?? "";
  let city = h.get("x-vercel-ip-city") ?? "";
  try {
    city = decodeURIComponent(city);
  } catch {}
  let country = code;
  try {
    if (code) country = new Intl.DisplayNames("en", { type: "region" }).of(code) ?? code;
  } catch {}
  return {
    city: city.slice(0, 80),
    region: (code === "IN" ? (INDIAN_STATES[region] ?? "") : "").slice(0, 80),
    country: country.slice(0, 80),
  };
}

export const isBot = (ua: string) =>
  !ua || /bot\b|crawl|spider|slurp|preview|headless|lighthouse|pingdom|uptime|facebookexternalhit|curl|wget|python|axios|node-fetch/i.test(ua);

/** [touch]: iPads say they are a Mac, and phones in "desktop site" mode say Linux. */
export function deviceOf(ua: string, touch: boolean) {
  const [device, os] = /iPhone|iPod/.test(ua)
    ? ["Mobile", "iPhone"]
    : /iPad/.test(ua) || (/Macintosh/.test(ua) && touch)
      ? ["Tablet", "iPad"]
      : /Android/.test(ua)
        ? [/Mobile/.test(ua) ? "Mobile" : "Tablet", "Android"]
        : /Windows/.test(ua)
          ? ["Windows", "Windows"]
          : /Macintosh/.test(ua)
            ? ["Mac", "Mac"]
            : /CrOS/.test(ua)
              ? ["Other", "Chromebook"]
              : /Linux/.test(ua)
                ? touch
                  ? ["Mobile", "Android"]
                  : ["Other", "Linux"]
                : ["Other", "Other"];
  const browser =
    (
      [
        [/Instagram/, "Instagram"],
        [/FBAN|FBAV/, "Facebook"],
        [/Edg(e|A|iOS)?\//, "Edge"],
        [/SamsungBrowser/, "Samsung Internet"],
        [/OPR\/|Opera/, "Opera"],
        [/Firefox|FxiOS/, "Firefox"],
        [/Chrome|CriOS/, "Chrome"],
        [/Safari/, "Safari"],
      ] as const
    ).find(([r]) => r.test(ua))?.[1] ?? "Other";
  return { device, os, browser };
}
