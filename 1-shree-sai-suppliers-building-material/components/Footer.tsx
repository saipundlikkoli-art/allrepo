import Link from "next/link";
import { site, nav } from "@/lib/site";
import { onlyHome } from "@/lib/preview";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Footer() {
  const c = site.contact;
  return (
    <footer className="w-full overflow-hidden bg-[#071833] text-sm text-white/75">
      <div className="bg-accent text-[#071833]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em]">Material desk</p>
            <p className="font-head text-2xl font-black uppercase">Send the list. Get the rate.</p>
          </div>
          <EnquiryButton className="rounded-full bg-[#071833] px-8 py-3.5 font-bold uppercase tracking-wide text-white shadow-md transition hover:opacity-90 active:scale-95">Enquiry Now</EnquiryButton>
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-10 text-center md:grid-cols-2 md:text-left lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-head text-2xl font-black uppercase text-white">{c.name}</p>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">{site.short}</p>
          <p className="mx-auto mt-4 max-w-xs md:mx-0">{site.banner}</p>
          <div className="mt-5 flex justify-center gap-2 md:justify-start">
            <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white shadow-md"><WhatsAppIcon className="h-6 w-6" /></a>
            <a href={`tel:+91${c.phones[0].number}`} aria-label="Call" className="grid h-11 w-11 place-items-center rounded-full bg-accent text-[#071833] shadow-md"><PhoneIcon className="h-5 w-5" /></a>
          </div>
        </div>
        <div className="lg:col-span-2">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-accent">Pages</p>
          <ul className="space-y-2">{nav.map((n) => <li key={n.href}>{onlyHome && n.href !== "/" ? <span className="cursor-default uppercase tracking-wide text-white/40">{n.label}</span> : <Link className="uppercase tracking-wide hover:text-accent" href={n.href}>{n.label}</Link>}</li>)}</ul>
        </div>
        <div className="lg:col-span-3">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-accent">{site.list.title}</p>
          <ul className="space-y-2">{site.list.items.slice(0, 6).map((i) => <li key={i.title}>{i.title}</li>)}</ul>
        </div>
        <div className="lg:col-span-3">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-accent">Yard</p>
          <ul className="space-y-3">
            <li className="mx-auto flex w-full min-w-0 max-w-sm flex-col items-center gap-1 text-center md:mx-0 md:max-w-none md:flex-row md:items-start md:text-left"><PinIcon className="h-4 w-4 shrink-0 text-accent" /><span className="min-w-0 break-words"><span className="block text-xs font-black uppercase tracking-[0.16em] text-accent">Shop</span>{c.address}</span></li>
            <li className="mx-auto flex w-full min-w-0 max-w-sm flex-col items-center gap-1 text-center md:mx-0 md:max-w-none md:flex-row md:items-start md:text-left"><PinIcon className="h-4 w-4 shrink-0 text-accent" /><span className="min-w-0 break-words"><span className="block text-xs font-black uppercase tracking-[0.16em] text-accent">Permanent</span>{c.permanent}</span></li>
            {c.phones.map((p) => <li key={p.number} className="flex items-center justify-center gap-2 md:justify-start"><PhoneIcon className="h-4 w-4 shrink-0 text-accent" /><a className="hover:text-accent" href={`tel:+91${p.number}`}>+91 {p.number}</a></li>)}
            <li className="flex items-center justify-center gap-2 md:justify-start"><WhatsAppIcon className="h-4 w-4 shrink-0 text-accent" /><a className="hover:text-accent" href={`https://wa.me/91${c.whatsapp}`}>+91 {c.whatsapp}</a></li>
            {c.email && <li className="flex items-center justify-center gap-2 md:justify-start"><MailIcon className="h-4 w-4 shrink-0 text-accent" /><a className="break-all hover:text-accent" href={`mailto:${c.email}`}>{c.email}</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-4 py-4 pb-28 text-center text-xs md:flex-row md:justify-between md:pb-4 md:text-left">
          <p>© {new Date().getFullYear()} {c.name}</p>
          <p className="flex gap-4">{onlyHome ? <><span className="cursor-default text-white/40">Terms</span><span className="cursor-default text-white/40">Privacy</span></> : <><Link className="hover:text-white" href="/terms-and-conditions">Terms</Link><Link className="hover:text-white" href="/privacy-policy">Privacy</Link></>}</p>
        </div>
      </div>
    </footer>
  );
}
