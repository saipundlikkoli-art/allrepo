"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { site, nav } from "@/lib/site";
import { onlyHome } from "@/lib/preview";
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
      className={`sticky top-0 z-40 border-b border-white/10 bg-[#071833] text-white transition-shadow ${scrolled ? "shadow-xl" : ""}`}>
      <div className={`relative mx-auto flex max-w-6xl items-center px-3 sm:px-4 ${scrolled ? "h-16" : "h-[4.5rem]"}`}>
        <Link href="/" className="z-10 flex min-w-0 items-center gap-2.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent font-head text-lg font-black text-[#071833] shadow-sm">{site.mark}</span>
          <span className="hidden min-w-0 leading-tight sm:block">
            <span className="block truncate font-head text-[15px] font-extrabold uppercase tracking-wide sm:text-base">{c.name}</span>
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] text-accent sm:block">{site.short}</span>
          </span>
        </Link>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => {
            const active = path === n.href;
            const locked = onlyHome && n.href !== "/";
            const cls = `px-3 py-2 text-sm font-semibold uppercase tracking-wide xl:px-4 ${active ? "text-accent" : locked ? "cursor-default text-white/40" : "text-white/80 transition-colors hover:text-white"}`;
            if (locked) return <span key={n.href} className={cls} aria-disabled="true">{n.label}</span>;
            return (
              <Link key={n.href} href={n.href} className={cls}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="z-10 ml-auto flex shrink-0 items-center gap-2">
          <a href={`tel:+91${c.phones[0].number}`} className="hidden items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-accent hover:text-accent xl:flex">
            <PhoneIcon className="h-4 w-4" /> +91 {c.phones[0].number}
          </a>
          <EnquiryButton className="shrink-0 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-[#071833] shadow-md transition hover:brightness-95 active:scale-95 sm:text-sm">Enquiry Now</EnquiryButton>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 lg:hidden">
            <span className="relative block h-3.5 w-5">
              <motion.span className="absolute left-0 top-0 h-0.5 w-5 bg-white" animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }} />
              <motion.span className="absolute left-0 top-[6px] h-0.5 w-5 bg-white" animate={{ opacity: open ? 0 : 1 }} />
              <motion.span className="absolute left-0 top-3 h-0.5 w-5 bg-white" animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }} />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden border-t border-white/10 bg-[#071833] lg:hidden">
            <ul className="mx-auto max-w-6xl space-y-1 px-4 py-3 text-center">
              {nav.map((n, i) => {
                const locked = onlyHome && n.href !== "/";
                const cls = `block px-3 py-3 font-semibold uppercase tracking-wide ${path === n.href ? "text-accent" : locked ? "cursor-default text-white/40" : "text-white"}`;
                return (
                  <motion.li key={n.href} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                    {locked ? <span className={cls} aria-disabled="true">{n.label}</span> : <Link href={n.href} className={cls}>{n.label}</Link>}
                  </motion.li>
                );
              })}
            </ul>
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 pb-4">
              <a href={`tel:+91${c.phones[0].number}`} className="flex items-center justify-center gap-2 rounded-full border border-white/30 py-3 font-semibold text-white"><PhoneIcon className="h-4 w-4" /> Call</a>
              <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-semibold text-white"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <motion.div aria-hidden style={{ scaleX: sx, originX: 0 }} className="absolute inset-x-0 bottom-0 h-[3px] bg-accent" />
    </motion.header>
  );
}
