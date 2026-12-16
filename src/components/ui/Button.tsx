import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "maroon" | "outline-light" | "outline-dark" | "ghost";

const styles: Record<Variant, string> = {
  gold: "sheen bg-gold text-maroon-950 hover:bg-gold-light shadow-[0_10px_30px_-12px_rgba(184,147,82,.8)]",
  maroon: "sheen bg-maroon text-ivory hover:bg-burgundy shadow-[0_10px_30px_-14px_rgba(74,18,28,.9)]",
  "outline-light": "border border-gold/70 text-ivory hover:bg-gold hover:text-maroon-950",
  "outline-dark": "border border-maroon/40 text-maroon hover:bg-maroon hover:text-ivory",
  ghost: "text-maroon hover:text-burgundy underline-offset-4 hover:underline",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 active:scale-[.98] disabled:opacity-60";

type LinkProps = { variant?: Variant; children: ReactNode; className?: string } & ComponentProps<typeof Link>;

export function ButtonLink({ variant = "gold", className = "", children, ...rest }: LinkProps) {
  return (
    <Link className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

type AProps = { variant?: Variant; children: ReactNode; className?: string } & ComponentProps<"a">;

export function ButtonA({ variant = "gold", className = "", children, ...rest }: AProps) {
  return (
    <a className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}

export const buttonClass = (variant: Variant = "gold", extra = "") => `${base} ${styles[variant]} ${extra}`;
