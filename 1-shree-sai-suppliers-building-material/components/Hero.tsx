"use client";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { heroImg } from "@/lib/media";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Hero() {
  const c = site.contact;
  const up = (d: number) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: "easeOut" as const } });
  return (
    <section className="relative overflow-hidden bg-[#071833] text-white">
      <img src={heroImg} alt="Cement, steel, sand and bricks stacked at the yard" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071833] via-[#071833]/88 to-[#071833]/25" />
      <div className="relative mx-auto flex max-w-6xl flex-col justify-end px-4 py-8 md:py-12">
        <motion.p {...up(0)} className="text-xs font-bold uppercase tracking-[0.28em] text-accent">Yard supply · {site.area}</motion.p>
        <motion.h1 {...up(0.1)} className="mt-3 max-w-3xl text-3xl font-black uppercase leading-[1.1] sm:text-4xl md:text-5xl">{site.banner}</motion.h1>
        <motion.p {...up(0.2)} className="mt-3 max-w-xl text-base text-white/80 md:text-lg">{site.intro}</motion.p>
        <motion.div {...up(0.3)} className="mt-5 flex flex-wrap gap-2">
          <EnquiryButton className="grow bg-accent px-7 py-3.5 font-bold text-primary shadow-lg transition hover:brightness-95 active:scale-95 sm:grow-0">Enquiry Now</EnquiryButton>
          <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex grow items-center justify-center gap-2 bg-[#25D366] px-6 py-3.5 font-bold text-white transition hover:brightness-95 active:scale-95 sm:grow-0"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
          <a href={`tel:+91${c.phones[0].number}`} className="flex grow items-center justify-center gap-2 border border-white/50 px-6 py-3.5 font-bold transition hover:bg-white/10 active:scale-95 sm:grow-0"><PhoneIcon className="h-5 w-5" /> Call now</a>
        </motion.div>
        <ul className="mt-6 grid gap-2 sm:grid-cols-3">
          {site.highlights.map((h, i) => (
            <motion.li key={h.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 + i * 0.1 }}
              className="border-l-4 border-accent bg-black/35 p-4 backdrop-blur-sm">
              <p className="font-head text-lg font-bold uppercase tracking-wide text-accent">{h.title}</p>
              <p className="mt-1 text-sm text-white/80">{h.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
