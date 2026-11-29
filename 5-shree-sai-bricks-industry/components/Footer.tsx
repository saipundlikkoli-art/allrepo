import Link from "next/link";
import { site, nav } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Footer() {
  const c = site.contact;
  const h = "mb-3 font-head text-lg font-bold text-accent";
  const a = "transition hover:text-accent";
  return (
    <footer className="relative bg-primary text-sm text-white/80">
      <div className="mx-auto max-w-6xl px-4">
        <div className="-translate-y-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-accent px-6 py-6 shadow-xl">
          <div>
            <p className="font-head text-2xl font-bold text-primary">Ready to place an order?</p>
            <p className="text-primary/80">Send your requirement and we will reply with a quote.</p>
          </div>
          <EnquiryButton className="rounded-full bg-primary px-7 py-3 font-bold text-white transition hover:opacity-90 active:scale-95">Enquiry Now</EnquiryButton>
        </div>
        <div className="grid gap-8 pb-10 pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-head text-2xl font-bold text-white">{c.name}</p>
            <p className="mt-1 text-accent">{site.short}</p>
            <p className="mt-3">{site.banner}</p>
            <div className="mt-4 flex gap-3">
              <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white transition hover:scale-110"><WhatsAppIcon className="h-6 w-6" /></a>
              <a href={`tel:+91${c.phones[0].number}`} aria-label="Call" className="grid h-11 w-11 place-items-center rounded-full bg-accent text-primary transition hover:scale-110"><PhoneIcon className="h-5 w-5" /></a>
            </div>
          </div>
          <div>
            <p className={h}>Quick links</p>
            <ul className="space-y-2">{nav.map((n) => <li key={n.href}><Link className={a} href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <p className={h}>{site.list.title}</p>
            <ul className="space-y-2">{site.list.items.slice(0, 6).map((i) => <li key={i.title}>{i.title}</li>)}</ul>
          </div>
          <div>
            <p className={h}>Contact</p>
            <ul className="space-y-3">
              <li className="flex gap-2"><PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{c.address}</li>
              {c.phones.map((p) => <li key={p.number} className="flex gap-2"><PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className={a} href={`tel:+91${p.number}`}>{p.label}: +91 {p.number}</a></li>)}
              <li className="flex gap-2"><WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className={a} href={`https://wa.me/91${c.whatsapp}`}>+91 {c.whatsapp}</a></li>
              {c.email && <li className="flex gap-2"><MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className={`${a} break-all`} href={`mailto:${c.email}`}>{c.email}</a></li>}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 py-5 pb-24 pr-16 text-xs md:pb-5 md:pr-0">
          <p>© {new Date().getFullYear()} {c.name}. All rights reserved.</p>
          <p className="flex gap-4"><Link className={a} href="/terms-and-conditions">Terms &amp; Conditions</Link><Link className={a} href="/privacy-policy">Privacy Policy</Link></p>
        </div>
      </div>
    </footer>
  );
}
