import Link from "next/link";
import { site, nav } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Footer() {
  const c = site.contact;
  return (
    <footer className="w-full overflow-hidden bg-[#143524] text-[#f6e7c1]">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 text-center">
        <p className="font-head text-lg italic text-accent">From the yard to your shop</p>
        <h2 className="mt-2 font-head text-3xl font-bold text-white sm:text-4xl">Order banana, mango, apple and grapes in bulk.</h2>
        <EnquiryButton className="mt-6 rounded-full bg-accent px-8 py-3 font-bold text-primary transition hover:brightness-95 active:scale-95">Enquiry Now</EnquiryButton>
      </div>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 border-t border-white/15 px-4 py-8 text-center md:grid-cols-3 md:text-left">
        <div>
          <p className="font-head text-xl text-white">{c.name}</p>
          <p className="mt-1 italic text-accent">{site.short}</p>
          <div className="mt-4 flex justify-center gap-2 md:justify-start">
            <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="h-6 w-6" /></a>
            <a href={`tel:+91${c.phones[0].number}`} aria-label="Call" className="grid h-11 w-11 place-items-center rounded-full bg-accent text-primary"><PhoneIcon className="h-5 w-5" /></a>
          </div>
        </div>
        <div>
          <p className="font-head text-lg text-accent">The shop</p>
          <ul className="mt-3 space-y-2">{nav.map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}</ul>
          <ul className="mt-4 space-y-1 text-sm text-white/70">{site.list.items.slice(0, 5).map((i) => <li key={i.title}>{i.title}</li>)}</ul>
        </div>
        <div>
          <p className="font-head text-lg text-accent">Find us</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="mx-auto flex w-full min-w-0 max-w-sm flex-col items-center gap-1 text-center md:mx-0 md:max-w-none md:flex-row md:items-start md:text-left"><PinIcon className="h-4 w-4 shrink-0 text-accent" /><span className="min-w-0 break-words"><span className="block text-xs uppercase tracking-wide text-accent">Shop</span>{c.address}</span></li>
            <li className="mx-auto flex w-full min-w-0 max-w-sm flex-col items-center gap-1 text-center md:mx-0 md:max-w-none md:flex-row md:items-start md:text-left"><PinIcon className="h-4 w-4 shrink-0 text-accent" /><span className="min-w-0 break-words"><span className="block text-xs uppercase tracking-wide text-accent">Permanent</span>{c.permanent}</span></li>
            {c.phones.map((p) => <li key={p.number} className="flex items-center justify-center gap-2 md:justify-start"><PhoneIcon className="h-4 w-4 shrink-0 text-accent" /><a className="hover:text-white" href={`tel:+91${p.number}`}>+91 {p.number}</a></li>)}
            <li className="flex items-center justify-center gap-2 md:justify-start"><WhatsAppIcon className="h-4 w-4 shrink-0 text-accent" /><a className="hover:text-white" href={`https://wa.me/91${c.whatsapp}`}>+91 {c.whatsapp}</a></li>
            {c.email && <li className="flex gap-2"><MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className="break-all hover:text-white" href={`mailto:${c.email}`}>{c.email}</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 pb-28 text-center text-xs text-white/60 md:pb-4">
        <p>© {new Date().getFullYear()} {c.name} · <Link className="underline" href="/terms-and-conditions">Terms</Link> · <Link className="underline" href="/privacy-policy">Privacy</Link></p>
      </div>
    </footer>
  );
}
