import { parts } from "@/lib/content";

/** Text where the words between *stars* stand out. */
export function Rich({ text, em = "" }: { text: string; em?: string }) {
  const p = parts(text);
  return p.map((x, i) => (
    <span key={i}>
      {x.accent ? <em className={em}>{x.text}</em> : x.text}
      {i < p.length - 1 ? " " : ""}
    </span>
  ));
}
