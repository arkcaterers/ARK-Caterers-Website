"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Sticky sub-navigation (menu categories, service tabs). While pinned, its
 * single frosted surface reaches up behind the floating header pills, so page
 * content never shows through and there is no seam (see .sticky-bar in globals.css).
 */
export function StickyBar({
  children,
  className = "",
  as: Tag = "div",
  label,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "nav";
  label?: string;
}) {
  const sentinel = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    // the sentinel sits just above the bar; once it scrolls under the header, the bar is pinned
    const io = new IntersectionObserver(
      ([e]) => {
        // only "stuck" once the sentinel has passed above the top edge (not when it is still below the fold)
        const pinned = !e.isIntersecting && e.boundingClientRect.top < 0;
        setStuck(pinned);
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden className="pointer-events-none relative h-px -translate-y-[calc(var(--header-offset)+1px)]" />
      <Tag aria-label={label} className={`sticky-bar ${stuck ? "is-stuck" : ""} ${className}`}>
        {children}
      </Tag>
    </>
  );
}
