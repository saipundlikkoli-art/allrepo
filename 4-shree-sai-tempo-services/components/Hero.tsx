"use client";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { patternStyle } from "@/lib/pattern";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Hero() {
  const c = site.contact;
  const split = site.hero === "split";
  const up = (d: number) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: "easeOut" as const } });
  const cards = site.highlights.map((h, i) => (
    <motion.li key={h.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 + i * 0.12, duration: 0.6 }}
      className="rounded-xl border border-white/15 bg-white/10 p-5 text-left backdrop-blur">
      <p className="font-head text-xl font-bold text-accent">{h.title}</p>
      <p className="mt-1 text-sm text-white/80">{h.desc}</p>
    </motion.li>
  ));
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div className="absolute inset-0" style={patternStyle(site.pattern)} />
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/35" />
      <div className={`relative mx-auto max-w-6xl px-4 pt-12 md:pt-24 ${split ? "grid items-center gap-10 pb-12 md:grid-cols-5 md:pb-24" : "pb-10 text-center"}`}>
        <div className={split ? "md:col-span-3" : "mx-auto max-w-3xl"}>
          <motion.p {...up(0)} className="inline-block rounded-full border border-accent/60 px-4 py-1 text-sm font-semibold text-accent">{c.name}</motion.p>
          <motion.h1 {...up(0.1)} className="mt-5 text-[2rem] font-bold leading-[1.15] sm:text-5xl md:text-6xl">{site.banner}</motion.h1>
          <motion.p {...up(0.2)} className={`mt-5 max-w-xl text-lg text-white/80 ${split ? "" : "mx-auto"}`}>{site.intro}</motion.p>
          <motion.div {...up(0.3)} className={`mt-8 flex flex-wrap gap-3 ${split ? "" : "justify-center"}`}>
            <EnquiryButton className="grow rounded-full bg-accent px-7 py-3.5 sm:grow-0 font-bold text-primary shadow-lg transition hover:brightness-95 active:scale-95">Enquiry Now</EnquiryButton>
            <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex grow items-center justify-center gap-2 sm:grow-0 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-white transition hover:brightness-95 active:scale-95"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
            <a href={`tel:+91${c.phones[0].number}`} className="flex grow items-center justify-center gap-2 sm:grow-0 rounded-full border border-white/50 px-6 py-3.5 font-bold transition hover:bg-white/10 active:scale-95"><PhoneIcon className="h-5 w-5" /> Call now</a>
          </motion.div>
        </div>
        {split && <ul className="space-y-3 md:col-span-2">{cards}</ul>}
      </div>
      {!split && <ul className="relative mx-auto grid max-w-6xl gap-4 px-4 pb-14 sm:grid-cols-3">{cards}</ul>}
    </section>
  );
}
