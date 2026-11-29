"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { site, nav } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [path]);
  const c = site.contact;
  const { scrollYProgress } = useScroll();
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.header initial={{ y: -64, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-40 px-3 pt-3 transition-all ${scrolled ? "pb-2" : "pb-3"}`}>
      <div className="relative mx-auto flex h-16 max-w-6xl items-center rounded-full bg-white px-3 shadow-lg ring-1 ring-slate-200 sm:px-4">
        <Link href="/" className="z-10 flex min-w-0 items-center gap-2.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary font-head text-sm font-black text-white">{site.mark}</span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-head text-[15px] font-extrabold text-primary">{c.name}</span>
            <span className="hidden text-xs font-medium text-slate-500 sm:block">{site.short}</span>
          </span>
        </Link>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => {
            const active = path === n.href;
            return (
              <Link key={n.href} href={n.href} className={`rounded-full px-3 py-2 text-sm font-semibold transition xl:px-4 ${active ? "bg-primary text-white" : "text-slate-600 hover:bg-soft hover:text-primary"}`}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="z-10 ml-auto flex shrink-0 items-center gap-2">
          <a href={`tel:+91${c.phones[0].number}`} className="hidden items-center gap-2 rounded-full bg-soft px-3 py-2 text-sm font-semibold text-primary xl:flex">
            <PhoneIcon className="h-4 w-4" /> +91 {c.phones[0].number}
          </a>
          <EnquiryButton className="shrink-0 rounded-full bg-accent px-4 py-2 text-xs font-bold text-white shadow transition hover:brightness-95 active:scale-95 sm:px-5 sm:py-2.5 sm:text-sm">Enquiry Now</EnquiryButton>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 lg:hidden">
            <span className="relative block h-3.5 w-5">
              <motion.span className="absolute left-0 top-0 h-0.5 w-5 bg-primary" animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }} />
              <motion.span className="absolute left-0 top-[6px] h-0.5 w-5 bg-primary" animate={{ opacity: open ? 0 : 1 }} />
              <motion.span className="absolute left-0 top-3 h-0.5 w-5 bg-primary" animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }} />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl bg-white shadow-lg lg:hidden">
            <ul className="space-y-1 px-4 py-3 text-center">
              {nav.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link href={n.href} className={`block rounded-full px-3 py-3 font-semibold ${path === n.href ? "bg-primary text-white" : "text-slate-700"}`}>{n.label}</Link>
                </motion.li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-3 px-4 pb-4">
              <a href={`tel:+91${c.phones[0].number}`} className="flex items-center justify-center gap-2 rounded-full border border-slate-300 py-3 font-semibold text-primary"><PhoneIcon className="h-4 w-4" /> Call</a>
              <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-semibold text-white"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <motion.div aria-hidden style={{ scaleX: sx, originX: 0 }} className="pointer-events-none absolute inset-x-6 bottom-3 hidden h-0" />
    </motion.header>
  );
}
