import Image from "next/image";
import { img } from "@/data/images";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DietMark } from "@/components/ui/Icons";

const dishes = [
  {
    name: "Mutton Biryani",
    text: "Rice layered and slow-cooked with tender mutton, mint and whole spices, so every grain carries the flavour of the meat.",
    image: img.biryaniDark,
    diet: "nonveg" as const,
    tag: "Most requested",
  },
  {
    name: "Banana-Leaf Virundhu",
    text: "Sambar, rasam, vatha kulambu, kootu, poriyal, appalam and payasam: the full traditional feast, served on the leaf.",
    image: img.tamilThali,
    diet: "veg" as const,
    tag: "Weddings",
  },
  {
    name: "Mutton Kola Urundai",
    text: "A Chettinad classic: minced mutton with roasted gram and coconut, fried crisp outside and soft inside.",
    image: img.grill,
    diet: "nonveg" as const,
    tag: "Chettinad",
  },
  {
    name: "South Indian Tiffin",
    text: "Paniyaram, idiyappam, Mysore bonda and filter coffee for the muhurtham morning.",
    image: img.tiffinSpread,
    diet: "veg" as const,
    tag: "Breakfast",
  },
  {
    name: "Chicken Tikka & Tandoor",
    text: "Spiced yoghurt marinades, grilled until charred and smoky. Served with mint chutney.",
    image: img.tandoori,
    diet: "nonveg" as const,
    tag: "Grills",
  },
  {
    name: "Traditional Sweets",
    text: "Warm gulab jamun, chilled elaneer payasam and pineapple kesari: the sweet finish guests remember.",
    image: img.gulabJamun,
    diet: "veg" as const,
    tag: "Dessert",
  },
];

export function SignatureDishes() {
  return (
    <section className="relative overflow-hidden bg-maroon py-24 text-ivory lg:py-32">
      <div className="pattern-arch absolute inset-0 opacity-[0.06]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          dark
          eyebrow="From our kitchen"
          title="Signature dishes"
          intro="The plates our guests talk about long after the celebration."
        />
        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d, i) => (
            <Reveal key={d.name} delay={(i % 3) * 100} variant="scale" className="group">
              <div className="relative mx-auto aspect-square w-[82%]">
                <svg viewBox="0 0 100 100" className="absolute -inset-[7%] h-[114%] w-[114%] transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:rotate-180" aria-hidden>
                  <circle cx="50" cy="50" r="48.5" fill="none" stroke="#B89352" strokeWidth=".4" strokeDasharray="1.5 3" />
                  <circle cx="50" cy="1.5" r="1.3" fill="#B89352" />
                </svg>
              <div className="relative h-full w-full overflow-hidden rounded-full ring-1 ring-gold/50">
                <Image
                  src={d.image.src + "&w=800"}
                  alt={d.image.alt}
                  fill
                  sizes="(min-width:1024px) 28vw, (min-width:640px) 42vw, 80vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              </div>
              <div className="mt-8 text-center">
                <span className="eyebrow text-[0.62rem] text-gold">{d.tag}</span>
                <h3 className="mt-2 flex items-center justify-center gap-2.5 text-3xl">
                  <span className="rounded-[4px] bg-ivory p-[2px]"><DietMark diet={d.diet} /></span>
                  {d.name}
                </h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed text-ivory/75">{d.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <ButtonLink href="/menu" variant="outline-light">View the full menu</ButtonLink>
        </div>
      </div>
    </section>
  );
}
