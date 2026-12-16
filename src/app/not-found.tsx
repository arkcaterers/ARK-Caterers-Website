import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-maroon px-5 pb-20 pt-36 text-center text-ivory">
      <Image src="/brand/submark-gold.png" alt="" width={160} height={150} className="h-auto w-32 opacity-90" />
      <p className="eyebrow mt-8 text-gold">Page not found</p>
      <h1 className="mt-3 text-5xl sm:text-6xl">This plate is empty</h1>
      <p className="mt-4 max-w-md text-ivory/80">The page you are looking for has moved or never existed. Let us take you back to the feast.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/menu" variant="outline-light">See the menu</ButtonLink>
      </div>
    </section>
  );
}
