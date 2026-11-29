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
    <section className="relative bg-soft">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-8 pt-4 md:grid-cols-2 md:pb-12 md:pt-6">
        <div>
          <motion.p {...up(0)} className="inline-flex rounded-full bg-white px-4 py-1 text-sm font-semibold text-primary shadow-sm">People for every site</motion.p>
          <motion.h1 {...up(0.1)} className="mt-3 text-3xl font-extrabold leading-[1.12] text-primary sm:text-4xl">{site.banner}</motion.h1>
          <motion.p {...up(0.2)} className="mt-3 max-w-xl text-base text-slate-600 md:text-lg">{site.intro}</motion.p>
          <motion.div {...up(0.3)} className="mt-5 flex flex-wrap gap-2">
            <EnquiryButton className="grow rounded-full bg-accent px-7 py-3.5 font-bold text-white shadow-lg transition hover:brightness-95 active:scale-95 sm:grow-0">Enquiry Now</EnquiryButton>
            <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex grow items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-white transition hover:brightness-95 active:scale-95 sm:grow-0"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
            <a href={`tel:+91${c.phones[0].number}`} className="flex grow items-center justify-center gap-2 rounded-full border border-primary/20 bg-white px-6 py-3.5 font-bold text-primary transition hover:bg-white/80 active:scale-95 sm:grow-0"><PhoneIcon className="h-5 w-5" /> Call now</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
          <img src={heroImg} alt="Site crew in safety helmets ready for work" className="h-56 w-full rounded-[1.75rem] object-cover shadow-xl sm:h-72" />
          <ul className="mt-3 grid gap-2 md:absolute md:-bottom-5 md:left-4 md:right-4 md:mt-0 md:grid-cols-3">
            {site.highlights.map((h) => (
              <li key={h.title} className="rounded-2xl bg-white/95 p-3 text-center shadow-lg backdrop-blur">
                <p className="font-head text-sm font-bold text-primary">{h.title}</p>
                <p className="mt-1 text-xs text-slate-500">{h.desc}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
      <div className="h-2 md:h-12" />
    </section>
  );
}
