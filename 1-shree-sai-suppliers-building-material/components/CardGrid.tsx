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
        <motion.article key={i.title} variants={card} whileHover={{ y: -6 }} className="group flex flex-col overflow-hidden bg-white shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-xl">
          <div className="relative h-44 overflow-hidden">
            <img src={imageFor(i.title)} alt={i.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-accent text-lg leading-none shadow-sm" aria-hidden>{i.icon}</span>
          </div>
          <div className="flex flex-1 flex-col border-t-4 border-accent p-5">
            <h3 className="text-xl font-black uppercase tracking-tight text-primary">{i.title}</h3>
            <p className="mt-2 flex-1 text-slate-600">{i.desc}</p>
            <button onClick={() => open(i.title)} className="mt-5 self-start rounded-full bg-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-accent hover:text-primary">{cta}</button>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
