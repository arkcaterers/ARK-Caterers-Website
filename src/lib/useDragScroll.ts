"use client";

import { useEffect, type RefObject } from "react";

/**
 * Lets a sideways-scrolling row be dragged with the mouse, then glides to the nearest item.
 * Touch and pen keep the browser's own swipe scrolling.
 */
export function useDragScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let pointer: number | null = null;
    let startX = 0;
    let startLeft = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0; // px per ms
    let dragging = false;
    let blockClick = false;
    let settle: ReturnType<typeof setTimeout> | undefined;

    const restore = () => {
      clearTimeout(settle);
      settle = undefined;
      el.style.scrollSnapType = "";
      el.style.scrollBehavior = "";
    };

    const down = (e: PointerEvent) => {
      blockClick = false;
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      pointer = e.pointerId;
      startX = lastX = e.clientX;
      startLeft = el.scrollLeft;
      lastTime = e.timeStamp;
      velocity = 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      const dx = e.clientX - startX;
      if (!dragging) {
        // A small wobble is still a click, so the Add buttons keep working
        if (Math.abs(dx) < 6) return;
        dragging = true;
        restore();
        el.setPointerCapture(e.pointerId);
        el.style.scrollSnapType = "none";
        el.style.scrollBehavior = "auto";
        el.style.cursor = "grabbing";
      }
      const dt = e.timeStamp - lastTime;
      if (dt > 0) velocity = 0.7 * ((e.clientX - lastX) / dt) + 0.3 * velocity;
      lastX = e.clientX;
      lastTime = e.timeStamp;
      el.scrollLeft = startLeft - dx;
    };

    const up = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      if (!dragging) return;
      dragging = false;
      blockClick = true;
      el.style.cursor = "";

      // Carry the throw forward, then stop on the closest item
      const reach = el.clientWidth * 0.6;
      const flick = e.timeStamp - lastTime < 80 ? Math.max(-reach, Math.min(reach, velocity * 260)) : 0;
      const max = el.scrollWidth - el.clientWidth;
      const goal = Math.max(0, Math.min(max, el.scrollLeft - flick));
      const inset = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      const stops = Array.from(el.children, (c) => Math.max(0, Math.min(max, (c as HTMLElement).offsetLeft - el.offsetLeft - inset)));
      const target = stops.reduce((a, b) => (Math.abs(b - goal) < Math.abs(a - goal) ? b : a), stops[0] ?? goal);
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: target, behavior: calm ? "instant" : "smooth" });
      settle = setTimeout(restore, 900);
    };

    const click = (e: MouseEvent) => {
      if (!blockClick) return;
      blockClick = false;
      e.preventDefault();
      e.stopPropagation();
    };
    // Stop the browser dragging the photo itself or selecting text
    const noNativeDrag = (e: Event) => e.preventDefault();

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("click", click, true);
    el.addEventListener("dragstart", noNativeDrag);
    return () => {
      restore();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("click", click, true);
      el.removeEventListener("dragstart", noNativeDrag);
    };
  }, [ref]);
}
