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
        <motion.article key={i.title} variants={card} whileHover={{ y: -8 }} className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-xl">
          <div className="relative h-48 overflow-hidden">
            <img src={imageFor(i.title)} alt={i.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-soft text-2xl" aria-hidden>{i.icon}</span>
              <h3 className="text-xl font-bold text-primary">{i.title}</h3>
            </div>
            <p className="mt-3 flex-1 text-slate-600">{i.desc}</p>
            <button onClick={() => open(i.title)} className="mt-5 self-start rounded-full bg-accent px-4 py-2 text-sm font-bold text-white transition hover:brightness-95">{cta}</button>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
