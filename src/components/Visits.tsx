"use client";

import { useEffect, useRef } from "react";
import { usePath } from "@/lib/usePath";

const BEAT = 30_000;
/** Coming back after this long is a new visit. */
const PAUSE = 30 * 60_000;

type Visit = { id: string; visitor: string; first: boolean; started: boolean; page: string; views: number; at: number };

/** The visit lasts as long as the tab; the visitor's random number stays in this browser. */
function currentVisit(): Visit {
  try {
    const v = JSON.parse(sessionStorage.getItem("ark-visit") ?? "null") as Visit | null;
    if (v?.id && Date.now() - v.at < PAUSE) return v;
  } catch {}
  let known: string | null = null;
  try {
    known = localStorage.getItem("ark-visitor");
  } catch {}
  return { id: crypto.randomUUID(), visitor: known ?? crypto.randomUUID(), first: !known, started: false, page: "", views: 0, at: 0 };
}

function send(page: string, live: boolean) {
  const v = currentVisit();
  if (v.page !== page) {
    v.page = page;
    v.views++;
  }
  v.at = Date.now();
  const keep = (x: Visit) => {
    try {
      sessionStorage.setItem("ark-visit", JSON.stringify(x));
    } catch {}
  };
  keep(v);
  // keepalive: also arrives when the tab is being closed
  fetch("/api/visit", {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...v, live, touch: navigator.maxTouchPoints > 1 }),
  })
    .then((r) => r.json())
    .then(({ ok }: { ok: boolean }) => {
      if (!ok) return;
      try {
        localStorage.setItem("ark-visitor", v.visitor);
      } catch {}
      const now = currentVisit();
      if (now.id === v.id && !now.started) keep({ ...now, started: true });
    })
    .catch(() => {});
}

/** Tells the owner's app that somebody is on the website, and on which page. Draws nothing. */
export function Visits() {
  const path = usePath();
  const page = useRef(path);

  useEffect(() => {
    page.current = path;
    if (document.visibilityState === "visible") send(path, true);
  }, [path]);

  useEffect(() => {
    const beat = setInterval(() => {
      if (document.visibilityState === "visible") send(page.current, true);
    }, BEAT);
    const change = () => send(page.current, document.visibilityState === "visible");
    document.addEventListener("visibilitychange", change);
    return () => {
      clearInterval(beat);
      document.removeEventListener("visibilitychange", change);
    };
  }, []);

  return null;
}
