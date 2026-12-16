/** Gold divider inspired by the arch motif of the brand pattern. */
export function Ornament({ className = "", tone = "gold" }: { className?: string; tone?: "gold" | "maroon" }) {
  const c = tone === "gold" ? "var(--color-gold)" : "var(--color-maroon)";
  return (
    <svg
      aria-hidden
      viewBox="0 0 160 20"
      className={`h-5 w-40 ${className}`}
      fill="none"
      stroke={c}
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M2 10h52" opacity=".7" />
      <path d="M106 10h52" opacity=".7" />
      <path d="M66 15c0-5 5-8 8-10.5.8-.7 1.5-1.6 2-2.5h0c.5.9 1.2 1.8 2 2.5 3 2.5 8 5.5 8 10.5" transform="translate(4)" />
      <path d="M72 15c0-3.5 3-5.5 5-7 2 1.5 5 3.5 5 7" transform="translate(3)" />
      <circle cx="80" cy="1.6" r="1.2" fill={c} stroke="none" />
      <path d="M58 10l2.5-2.5L63 10l-2.5 2.5zM97 10l2.5-2.5L102 10l-2.5 2.5z" fill={c} stroke="none" />
    </svg>
  );
}
