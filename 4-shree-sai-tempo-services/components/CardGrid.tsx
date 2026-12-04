"use client";
import { motion } from "framer-motion";
import type { Item } from "@/lib/types";
import { imageFor } from "@/lib/media";
import { useEnquiry } from "./EnquiryProvider";

const cont = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const card = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };

export default function CardGrid({ items, cta = "Enquire now" }: { items: Item[]; cta?: string }) {
  const { open } = useEnquiry();
  return (
    <motion.div variants={cont} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <motion.article key={i.title} variants={card} whileHover={{ y: -6 }} className="group relative min-h-[280px] overflow-hidden bg-[#0b1220] text-white">
          <img src={imageFor(i.title)} alt={i.title} className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/55 to-transparent" />
          <div className="relative flex h-full min-h-[280px] flex-col justify-end p-5">
            <span className="text-3xl" aria-hidden>{i.icon}</span>
            <h3 className="mt-2 text-2xl font-black uppercase tracking-tight">{i.title}</h3>
            <p className="mt-1 text-sm text-white/80">{i.desc}</p>
            <button onClick={() => open(i.title)} className="mt-4 self-start rounded-full bg-accent px-5 py-2.5 text-xs font-black uppercase tracking-wide text-[#0b1220] shadow-sm">{cta}</button>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
