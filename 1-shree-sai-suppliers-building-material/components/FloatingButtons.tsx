"use client";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function FloatingButtons() {
  const c = site.contact;
  return (
    <motion.div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, type: "spring" }}>
      <a href={`tel:+91${c.phones[0].number}`} aria-label="Call us" className="grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full bg-accent text-[#071833] shadow-lg transition hover:scale-110"><PhoneIcon className="h-6 w-6" /></a>
      <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="relative grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110">
        <motion.span className="absolute inset-0 rounded-full bg-[#25D366]" animate={{ scale: [1, 1.6], opacity: [0.5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </motion.div>
  );
}
