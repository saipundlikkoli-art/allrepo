"use client";
import { motion } from "framer-motion";
import { site } from "@/lib/site";

export default function Marquee() {
  const base = site.list.items.map((i) => i.title);
  const row = [...base, ...base, ...base, ...base, ...base, ...base];
  return (
    <div className="overflow-hidden bg-[#0b1220] py-3 text-accent" aria-hidden="true">
      <motion.div className="flex w-max font-head text-lg font-bold" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
        {row.map((t, i) => <span key={i} className="flex items-center gap-10 whitespace-nowrap pr-10 uppercase tracking-[0.25em]">{t}<span className="h-2 w-2 bg-accent" /></span>)}
      </motion.div>
    </div>
  );
}
