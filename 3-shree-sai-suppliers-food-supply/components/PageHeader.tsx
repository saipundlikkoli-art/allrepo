"use client";
import { motion } from "framer-motion";
import { heroImg } from "@/lib/media";

export default function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="bg-[#fffaf3] px-4 py-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-[#ead9b8]">
        <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#173d28]/72" />
        <div className="relative px-6 py-14 text-center md:py-20">
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="font-head text-4xl font-bold text-[#F6E7C1] md:text-5xl">{title}</motion.h1>
          {sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mx-auto mt-3 max-w-xl text-lg text-white/85">{sub}</motion.p>}
        </div>
      </div>
    </section>
  );
}
