"use client";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { heroImg } from "@/lib/media";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Hero() {
  const c = site.contact;
  const up = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: "easeOut" as const } });
  return (
    <section className="bg-[#fffaf3] px-4 pb-8 pt-4">
      <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="text-center lg:text-left">
          <motion.p {...up(0)} className="font-head text-lg italic text-[#8a5a2b]">Wholesale kitchen staples</motion.p>
          <motion.h1 {...up(0.1)} className="mt-2 font-head text-3xl font-bold leading-tight text-primary sm:text-4xl md:text-5xl">{site.banner}</motion.h1>
          <motion.p {...up(0.2)} className="mx-auto mt-5 max-w-xl text-lg text-[#4b5563] lg:mx-0">{site.intro}</motion.p>
          <motion.div {...up(0.3)} className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <EnquiryButton className="grow rounded-full bg-primary px-7 py-3.5 font-bold text-[#F6E7C1] shadow-lg transition hover:brightness-110 active:scale-95 sm:grow-0">Enquiry Now</EnquiryButton>
            <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex grow items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-white transition hover:brightness-95 active:scale-95 sm:grow-0"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
            <a href={`tel:+91${c.phones[0].number}`} className="flex grow items-center justify-center gap-2 rounded-full border border-primary/30 px-6 py-3.5 font-bold text-primary transition hover:bg-white active:scale-95 sm:grow-0"><PhoneIcon className="h-5 w-5" /> Call now</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="rounded-[2.5rem] bg-[#f3e6c8] p-3">
          <img src={heroImg} alt="Rice, pulses, spices and oil ready for bulk supply" className="h-52 w-full rounded-[1.5rem] object-cover sm:h-64 md:h-80" />
        </motion.div>
      </div>
      <ul className="mx-auto mt-6 grid max-w-6xl gap-3 sm:grid-cols-3">
        {site.highlights.map((h, i) => (
          <motion.li key={h.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.1 }}
            className="rounded-[1.5rem] border border-[#ead9b8] bg-white px-5 py-5 text-center">
            <p className="font-head text-xl font-bold text-primary">{h.title}</p>
            <p className="mt-1 text-sm text-slate-600">{h.desc}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
