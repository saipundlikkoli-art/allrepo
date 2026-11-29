"use client";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { patternStyle } from "@/lib/pattern";

export default function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div className="absolute inset-0" style={patternStyle(site.pattern)} />
      <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-20">
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-bold md:text-5xl">{title}</motion.h1>
        {sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-3 max-w-xl text-lg text-white/80">{sub}</motion.p>}
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.6 }} style={{ originX: 0 }} className="mt-6 h-1 w-24 rounded bg-accent" />
      </div>
    </section>
  );
}
