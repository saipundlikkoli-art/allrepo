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
        <motion.article key={i.title} variants={card} whileHover={{ y: -6 }} className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#ead9b8] bg-white">
          <div className="relative m-3 h-44 overflow-hidden rounded-[1.25rem]">
            <img src={imageFor(i.title)} alt={i.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute bottom-3 left-3 rounded-full bg-[#fffaf3] px-3 py-1 text-xl shadow" aria-hidden>{i.icon}</span>
          </div>
          <div className="flex flex-1 flex-col px-5 pb-5">
            <h3 className="font-head text-2xl font-bold text-primary">{i.title}</h3>
            <p className="mt-1 flex-1 text-slate-600">{i.desc}</p>
            <button onClick={() => open(i.title)} className="mt-4 self-start rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-[#F6E7C1] shadow-sm transition hover:brightness-110">{cta}</button>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
