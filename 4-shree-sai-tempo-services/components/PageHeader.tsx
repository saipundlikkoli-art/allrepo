"use client";
import { motion } from "framer-motion";
import { heroImg } from "@/lib/media";

export default function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#0b1220] text-white">
      <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1220] to-[#0b1220]/40" />
      <div className="absolute bottom-0 left-0 top-0 w-3 bg-accent" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-black uppercase tracking-[0.35em] text-accent">Shree Sai Tempo</motion.p>
        <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }} className="mt-3 text-4xl font-black uppercase md:text-6xl">{title}</motion.h1>
        {sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mt-3 max-w-xl text-lg text-white/80">{sub}</motion.p>}
      </div>
    </section>
  );
}
