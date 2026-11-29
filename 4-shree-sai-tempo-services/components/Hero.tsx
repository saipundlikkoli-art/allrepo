"use client";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { heroImg } from "@/lib/media";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Hero() {
  const c = site.contact;
  const up = (d: number) => ({ initial: { opacity: 0, x: -24 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.65, delay: d, ease: "easeOut" as const } });
  return (
    <section className="relative overflow-hidden bg-[#0b1220] text-white">
      <img src={heroImg} alt="Covered tempo truck on the highway" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1220] via-[#0b1220]/80 to-[#0b1220]/30" />
      <div className="absolute bottom-0 left-0 top-0 hidden w-2 bg-accent md:block" />
      <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-4 py-8 md:py-12">
        <motion.p {...up(0)} className="text-xs font-black uppercase tracking-[0.35em] text-accent">South India routes</motion.p>
        <motion.h1 {...up(0.08)} className="mt-3 max-w-2xl text-3xl font-black uppercase leading-tight sm:text-5xl">{site.banner}</motion.h1>
        <motion.p {...up(0.16)} className="mt-5 max-w-lg text-lg text-white/80">{site.intro}</motion.p>
        <motion.div {...up(0.24)} className="mt-8 flex flex-wrap gap-3">
          <EnquiryButton className="grow -skew-x-6 bg-accent px-7 py-3.5 font-black uppercase tracking-wide text-[#0b1220] shadow-lg transition hover:brightness-95 active:scale-95 sm:grow-0"><span className="inline-block skew-x-6">Book a truck</span></EnquiryButton>
          <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex grow items-center justify-center gap-2 bg-[#25D366] px-6 py-3.5 font-bold text-white sm:grow-0"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
          <a href={`tel:+91${c.phones[0].number}`} className="flex grow items-center justify-center gap-2 border border-white/40 px-6 py-3.5 font-bold sm:grow-0"><PhoneIcon className="h-5 w-5" /> Call now</a>
        </motion.div>
        <ul className="mt-6 grid max-w-3xl gap-px bg-accent/40 sm:grid-cols-3">
          {site.highlights.map((h) => (
            <li key={h.title} className="bg-[#0b1220]/80 p-4 backdrop-blur">
              <p className="text-sm font-black uppercase tracking-widest text-accent">{h.title}</p>
              <p className="mt-1 text-sm text-white/75">{h.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
