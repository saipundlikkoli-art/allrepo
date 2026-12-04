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
    <section className="bg-[#f6efe6] px-3 py-4 md:px-4 md:py-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden border-4 border-[#7F2A18] md:border-8">
        <img src={heroImg} alt="Stacks of red clay bricks at the yard" className="h-48 w-full object-cover sm:h-64 md:h-[26rem]" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-[#3b120c]/85 via-[#3b120c]/25 to-transparent md:block" />
        <div className="relative bg-[#3b120c] p-4 text-[#F8E7D3] md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent md:p-8">
          <motion.p {...up(0)} className="font-head text-sm uppercase tracking-[0.25em] text-accent">Kiln-fired · bulk loads</motion.p>
          <motion.h1 {...up(0.1)} className="mt-2 max-w-3xl font-head text-3xl font-bold text-[#F8E7D3] sm:text-5xl">{site.banner}</motion.h1>
          <motion.p {...up(0.2)} className="mt-2 max-w-xl text-base text-white/85">{site.intro}</motion.p>
          <motion.div {...up(0.3)} className="mt-4 flex flex-wrap gap-2">
            <EnquiryButton className="grow rounded-full bg-accent px-7 py-3.5 font-bold text-primary shadow-lg transition hover:brightness-95 active:scale-95 sm:grow-0">Enquiry Now</EnquiryButton>
            <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex grow items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-white shadow-md sm:grow-0"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
            <a href={`tel:+91${c.phones[0].number}`} className="flex grow items-center justify-center gap-2 rounded-full border border-[#F8E7D3]/60 px-6 py-3.5 font-bold text-[#F8E7D3] sm:grow-0"><PhoneIcon className="h-5 w-5" /> Call now</a>
          </motion.div>
        </div>
      </div>
      <ul className="mx-auto mt-4 grid max-w-6xl border-4 border-[#7F2A18] bg-white sm:grid-cols-3">
        {site.highlights.map((h) => (
          <li key={h.title} className="border-[#7F2A18] p-5 sm:border-r last:border-r-0">
            <p className="font-head text-xl font-bold text-primary">{h.title}</p>
            <p className="mt-1 text-sm text-stone-600">{h.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
