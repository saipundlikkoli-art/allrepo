"use client";
import { motion } from "framer-motion";
import type { Item } from "@/lib/types";
import { useEnquiry } from "./EnquiryProvider";

const cont = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const card = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };

export default function CardGrid({ items, cta = "Enquire now" }: { items: Item[]; cta?: string }) {
  const { open } = useEnquiry();
  return (
    <motion.div variants={cont} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <motion.article key={i.title} variants={card} whileHover={{ y: -8 }} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl">
          <div className="grid h-14 w-14 place-items-center rounded-xl bg-soft text-3xl transition-transform duration-300 group-hover:scale-110" aria-hidden>{i.icon}</div>
          <h3 className="mt-4 text-xl font-bold text-primary">{i.title}</h3>
          <p className="mt-1 flex-1 text-slate-600">{i.desc}</p>
          <button onClick={() => open(i.title)} className="mt-5 self-start border-b-2 border-accent pb-0.5 text-sm font-bold text-primary transition-all group-hover:pr-2">{cta}</button>
        </motion.article>
      ))}
    </motion.div>
  );
}
