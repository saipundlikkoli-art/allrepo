import Link from "next/link";
import { site, nav } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Footer() {
  const c = site.contact;
  return (
    <footer className="w-full overflow-hidden border-t-4 border-accent bg-[#0b1220] text-sm text-white/75">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-10 text-center md:grid-cols-3 md:text-left">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.32em] text-accent">South India fleet</p>
          <p className="mt-3 break-words text-3xl font-black uppercase leading-tight text-white sm:text-4xl">{c.name}</p>
          <p className="mt-4 max-w-sm">{site.intro}</p>
          <EnquiryButton className="mt-6 bg-accent px-6 py-3 font-black uppercase tracking-widest text-[#0b1220] transition hover:brightness-95">Book a truck</EnquiryButton>
        </div>
        <div>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.22em] text-accent">Routes</p>
          <ul className="space-y-2">{nav.map((n) => <li key={n.href}><Link className="uppercase tracking-wide hover:text-accent" href={n.href}>{n.label}</Link></li>)}</ul>
          <ul className="mt-5 space-y-1 text-white/60">{site.list.items.map((i) => <li key={i.title}>{i.title}</li>)}</ul>
        </div>
        <div>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.22em] text-accent">Dispatch</p>
          <ul className="space-y-3">
            <li className="flex gap-2"><PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{c.address}</li>
            {c.phones.map((p) => <li key={p.number} className="flex gap-2"><PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className="text-lg font-black text-white hover:text-accent" href={`tel:+91${p.number}`}>+91 {p.number}</a></li>)}
            <li className="flex gap-2"><WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className="hover:text-accent" href={`https://wa.me/91${c.whatsapp}`}>+91 {c.whatsapp}</a></li>
            {c.email && <li className="flex gap-2"><MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className="break-all hover:text-accent" href={`mailto:${c.email}`}>{c.email}</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 pb-28 text-xs uppercase tracking-widest md:pb-4">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 text-center md:flex-row md:justify-between md:text-left">
          <p>© {new Date().getFullYear()} {c.name}</p>
          <p className="flex gap-4"><Link href="/terms-and-conditions">Terms</Link><Link href="/privacy-policy">Privacy</Link></p>
        </div>
      </div>
    </footer>
  );
}
