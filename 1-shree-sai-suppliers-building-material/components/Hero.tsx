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
    <section className="bg-white text-[#1c1917]">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 md:grid-cols-2 md:py-12">
        <div>
          <motion.p {...up(0)} className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Yard supply · {site.area}</motion.p>
          <motion.h1 {...up(0.1)} className="mt-3 max-w-xl text-3xl font-black uppercase leading-[1.1] text-[#1c1917] sm:text-4xl md:text-5xl">{site.banner}</motion.h1>
          <motion.p {...up(0.2)} className="mt-3 max-w-xl text-base text-[#44403c] md:text-lg">{site.intro}</motion.p>
          <motion.div {...up(0.3)} className="mt-5 flex flex-wrap gap-2">
            <EnquiryButton className="grow rounded-full bg-accent px-7 py-3.5 font-bold text-[#071833] shadow-md transition hover:brightness-95 active:scale-95 sm:grow-0">Enquiry Now</EnquiryButton>
            <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex grow items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-white shadow-md transition hover:brightness-95 active:scale-95 sm:grow-0"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
            <a href={`tel:+91${c.phones[0].number}`} className="flex grow items-center justify-center gap-2 rounded-full border-2 border-[#1c1917] px-6 py-3.5 font-bold text-[#1c1917] transition hover:bg-[#faf7f2] active:scale-95 sm:grow-0"><PhoneIcon className="h-5 w-5" /> Call now</a>
          </motion.div>
        </div>
        <motion.img initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} src={heroImg} alt="Cement, steel, sand and bricks stacked at the yard" className="h-56 w-full object-cover sm:h-72 md:h-80" />
      </div>
      <ul className="mx-auto grid max-w-6xl gap-3 px-4 pb-8 sm:grid-cols-3 md:pb-12">
        {site.highlights.map((h, i) => (
          <motion.li key={h.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.1 }}
            className="border border-[#eadfd4] border-l-4 border-l-accent bg-[#fffaf6] p-4">
            <p className="font-head text-lg font-bold uppercase tracking-wide text-[#1c1917]">{h.title}</p>
            <p className="mt-1 text-sm text-[#57534e]">{h.desc}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
