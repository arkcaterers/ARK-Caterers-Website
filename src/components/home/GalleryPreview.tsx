"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { img } from "@/data/images";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ease } from "@/components/motion/tokens";

const tiles = [
  { i: img.buffet, c: "col-span-2 row-span-2" },
  { i: img.biryaniServe, c: "" },
  { i: img.idliSambar, c: "" },
  { i: img.appamThali, c: "row-span-2" },
  { i: img.sweets, c: "" },
  { i: img.sadhya, c: "col-span-2" },
  { i: img.tandoori, c: "" },
];

export function GalleryPreview() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Gallery" title="A feast for the eyes" intro="Moments and plates from our kitchen." />
        <div className="mt-14 grid grid-flow-dense auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 md:gap-4">
          {tiles.map(({ i, c }, idx) => (
            <motion.div
              key={idx}
              className={`group relative overflow-hidden rounded-2xl ${c}`}
              initial={{ clipPath: "inset(100% 0% 0% 0% round 16px)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1.1, ease, delay: (idx % 4) * 0.1 }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.3 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 1.6, ease, delay: (idx % 4) * 0.1 }}
              >
                <Image
                  src={i.src + "&w=900"}
                  alt={i.alt}
                  fill
                  sizes="(min-width:768px) 25vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
              </motion.div>
              <div className="absolute inset-0 bg-maroon/0 transition duration-500 group-hover:bg-maroon/20" aria-hidden />
            </motion.div>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <ButtonLink href="/gallery" variant="maroon">See the full gallery</ButtonLink>
        </div>
      </div>
    </section>
  );
}
