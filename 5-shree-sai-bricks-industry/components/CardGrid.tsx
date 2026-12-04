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
    <motion.div variants={cont} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <motion.article key={i.title} variants={card} whileHover={{ y: -6 }} className="group flex flex-col border-4 border-[#7F2A18] bg-[#fffaf4]">
          <div className="relative h-48 overflow-hidden border-b-4 border-[#7F2A18]">
            <img src={imageFor(i.title)} alt={i.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute left-3 top-3 border-2 border-[#7F2A18] bg-[#F8E7D3] px-2 py-1 text-2xl" aria-hidden>{i.icon}</span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-head text-2xl font-bold text-primary">{i.title}</h3>
            <p className="mt-2 flex-1 text-stone-600">{i.desc}</p>
            <button onClick={() => open(i.title)} className="mt-4 self-start rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-accent shadow-sm transition hover:bg-[#5c1c10]">{cta}</button>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
