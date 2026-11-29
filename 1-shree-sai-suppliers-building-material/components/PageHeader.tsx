"use client";
import { motion } from "framer-motion";
import { heroImg } from "@/lib/media";

export default function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#071833] text-white">
      <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071833] via-[#071833]/80 to-[#071833]/40" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-bold uppercase tracking-[0.28em] text-accent">Shree Sai Suppliers</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-3 text-4xl font-black uppercase md:text-5xl">{title}</motion.h1>
        {sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-3 max-w-xl text-lg text-white/80">{sub}</motion.p>}
      </div>
    </section>
  );
}
