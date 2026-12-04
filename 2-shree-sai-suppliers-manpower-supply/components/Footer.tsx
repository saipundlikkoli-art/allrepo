import Link from "next/link";
import { site, nav } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Footer() {
  const c = site.contact;
  return (
    <footer className="w-full overflow-hidden rounded-t-[2rem] bg-white text-sm text-slate-600 shadow-[0_-12px_40px_rgba(11,59,76,0.08)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="flex flex-col items-center gap-4 rounded-[1.5rem] bg-soft px-5 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-sm font-semibold text-accent">Crew on call</p>
            <p className="font-head text-2xl font-extrabold text-primary md:text-3xl">Tell us how many people you need.</p>
          </div>
          <EnquiryButton className="rounded-full bg-accent px-7 py-3 font-bold text-white transition hover:brightness-95 active:scale-95">Enquiry Now</EnquiryButton>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-8 text-center md:grid-cols-2 md:text-left lg:grid-cols-4">
          <div>
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary font-head font-black text-white md:mx-0">{site.mark}</span>
            <p className="mt-3 font-head text-xl font-extrabold text-primary">{c.name}</p>
            <p className="text-slate-500">{site.short}</p>
            <div className="mt-4 flex justify-center gap-2 md:justify-start">
              <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="h-6 w-6" /></a>
              <a href={`tel:+91${c.phones[0].number}`} aria-label="Call" className="grid h-11 w-11 place-items-center rounded-full bg-primary text-white"><PhoneIcon className="h-5 w-5" /></a>
            </div>
          </div>
          <div>
            <p className="mb-3 font-bold text-primary">Visit</p>
            <ul className="space-y-2">{nav.map((n) => <li key={n.href}><Link className="hover:text-accent" href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <p className="mb-3 font-bold text-primary">{site.list.title}</p>
            <ul className="space-y-2">{site.list.items.slice(0, 6).map((i) => <li key={i.title}>{i.title}</li>)}</ul>
          </div>
          <div>
            <p className="mb-3 font-bold text-primary">Reach the desk</p>
            <ul className="space-y-3">
              <li className="mx-auto flex w-full min-w-0 max-w-sm flex-col items-center gap-1 text-center md:mx-0 md:max-w-none md:flex-row md:items-start md:text-left"><PinIcon className="h-4 w-4 shrink-0 text-accent" /><span className="min-w-0 break-words"><span className="block text-xs font-bold uppercase text-primary">Shop</span>{c.address}</span></li>
              <li className="mx-auto flex w-full min-w-0 max-w-sm flex-col items-center gap-1 text-center md:mx-0 md:max-w-none md:flex-row md:items-start md:text-left"><PinIcon className="h-4 w-4 shrink-0 text-accent" /><span className="min-w-0 break-words"><span className="block text-xs font-bold uppercase text-primary">Permanent</span>{c.permanent}</span></li>
              {c.phones.map((p) => <li key={p.number} className="flex items-center justify-center gap-2 md:justify-start"><PhoneIcon className="h-4 w-4 shrink-0 text-accent" /><a className="hover:text-primary" href={`tel:+91${p.number}`}>+91 {p.number}</a></li>)}
              <li className="flex items-center justify-center gap-2 md:justify-start"><WhatsAppIcon className="h-4 w-4 shrink-0 text-accent" /><a className="hover:text-primary" href={`https://wa.me/91${c.whatsapp}`}>+91 {c.whatsapp}</a></li>
              {c.email && <li className="flex gap-2"><MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className="break-all hover:text-primary" href={`mailto:${c.email}`}>{c.email}</a></li>}
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center gap-3 border-t border-slate-200 pb-24 pt-5 text-center text-xs sm:flex-row sm:justify-between sm:pb-2 sm:text-left">
          <p>© {new Date().getFullYear()} {c.name}</p>
          <p className="flex flex-wrap justify-center gap-4"><Link className="hover:text-primary" href="/terms-and-conditions">Terms</Link><Link className="hover:text-primary" href="/privacy-policy">Privacy</Link></p>
        </div>
      </div>
    </footer>
  );
}
