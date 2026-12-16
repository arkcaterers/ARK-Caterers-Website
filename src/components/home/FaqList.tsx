import { Plus } from "lucide-react";
import { faqs } from "@/data/content";

export function FaqList({ limit }: { limit?: number }) {
  const list = limit ? faqs.slice(0, limit) : faqs;
  return (
    <div className="divide-y divide-gold/30 border-y border-gold/30">
      {list.map((f) => (
        <details key={f.q} className="group py-2">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left [&::-webkit-details-marker]:hidden">
            <span className="font-display text-2xl text-maroon">{f.q}</span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/60 text-maroon transition group-open:rotate-45 group-open:bg-maroon group-open:text-gold">
              <Plus className="h-4 w-4" aria-hidden />
            </span>
          </summary>
          <p className="max-w-3xl pb-5 pr-12 leading-relaxed text-ember-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
