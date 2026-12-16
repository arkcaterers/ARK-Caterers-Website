"use client";

import { motion } from "motion/react";
import { ease } from "@/components/motion/tokens";

/** Soft page transition: every route rises in with a short fade. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
      {children}
    </motion.div>
  );
}
