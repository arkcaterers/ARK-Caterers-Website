import { Plus } from "lucide-react";
import { getSite } from "@/lib/liveSite";

export async function FaqList({ limit }: { limit?: number }) {
  const { faqs } = await getSite();
  const list = limit ? faqs.slice(0, limit) : faqs;
  return (
    <div className="border-b border-maroon/15">
      {list.map((f, i) => (
        <details key={i} name="faq" className="group border-t border-maroon/15">
          <summary className="flex cursor-pointer list-none items-center gap-5 py-6 text-left [&::-webkit-details-marker]:hidden">
            <span className="w-6 shrink-0 text-xs font-extrabold tabular-nums text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1 font-display text-[1.45rem] leading-snug text-maroon transition-all duration-300 group-hover:translate-x-1 group-open:italic sm:text-2xl">
              {f.q}
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-maroon/25 text-maroon transition-all duration-500 group-hover:border-maroon group-open:rotate-[135deg] group-open:border-maroon group-open:bg-maroon group-open:text-gold">
              <Plus className="h-4 w-4" aria-hidden />
            </span>
          </summary>
          <p className="max-w-3xl pb-7 pl-11 pr-14 leading-relaxed text-ember-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
