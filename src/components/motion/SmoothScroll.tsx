"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

let instance: Lenis | null = null;

/** The site-wide Lenis instance (null before mount or when smooth scroll is off). */
export function getLenis() {
  return instance;
}

/** Smoothly scroll to an element or position; falls back to native scrolling. */
export function smoothScrollTo(target: HTMLElement | number, opts?: { immediate?: boolean }) {
  if (instance) {
    instance.scrollTo(target, { immediate: opts?.immediate });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: opts?.immediate ? "auto" : "smooth" });
  else target.scrollIntoView({ behavior: opts?.immediate ? "auto" : "smooth" });
}

/**
 * Lenis smooth scrolling for the whole site (mouse wheel / trackpad).
 * Phones keep their native touch scrolling. Honours "reduce motion".
 * Pauses itself whenever something locks the page (curtain menu, photo
 * lightbox, My Menu tray all set body overflow: hidden), and lets scrollable
 * panels inside those overlays scroll normally.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 1,
      anchors: true, // in-page #links glide, honouring each section's scroll-margin
      stopInertiaOnNavigate: true,
      allowNestedScroll: true, // overflow:auto panels (menu, tray) scroll natively
      prevent: (node) => node.closest?.("[data-lenis-prevent]") != null,
    });
    instance = lenis;

    // Pause while any overlay locks the page, resume when it unlocks
    const body = document.body;
    const sync = () => {
      if (body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    };
    const mo = new MutationObserver(sync);
    mo.observe(body, { attributes: true, attributeFilter: ["style"] });

    return () => {
      mo.disconnect();
      lenis.destroy();
      instance = null;
    };
  }, []);

  return null;
}
