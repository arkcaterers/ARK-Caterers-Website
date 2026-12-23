"use client";

import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { smoothScrollTo } from "@/components/motion/SmoothScroll";
import { ease } from "@/components/motion/tokens";
import { setMenuView, useMenuView, type MenuView } from "@/lib/menuView";
import { MenuExplorer } from "./MenuExplorer";
import { PackagePicker } from "./PackagePicker";
import { SignatureStrip } from "./SignatureStrip";

/** Opens on the packages, with "Customize menu" above them; that opens the full dish list. */
export function MenuExperience() {
  const view = useMenuView();

  const go = (next: MenuView) => {
    setMenuView(next);
    requestAnimationFrame(() => {
      const el = document.getElementById("menu-top");
      if (!el) return;
      smoothScrollTo(el);
      el.focus({ preventScroll: true });
    });
  };

  return (
    <div id="menu-top" tabIndex={-1} className="scroll-mt-[var(--header-offset)] outline-none">
      <motion.div key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease }}>
        {view === "packages" ? (
          <PackagePicker onCustomize={() => go("customize")} />
        ) : (
          <div className="pb-4">
            <div className="mx-auto max-w-7xl px-5 pt-8 md:pt-12 lg:px-8">
              <button
                type="button"
                onClick={() => go("packages")}
                className="group inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-bold text-maroon ring-1 ring-maroon/35 transition duration-300 hover:bg-maroon hover:text-ivory active:scale-95"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
                Back to packages
              </button>
            </div>
            <MenuExplorer />
            <SignatureStrip />
          </div>
        )}
      </motion.div>
    </div>
  );
}
