import Link from "next/link";
import { site, nav } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import EnquiryButton from "./EnquiryButton";

export default function Footer() {
  const c = site.contact;
  return (
    <footer className="w-full overflow-hidden bg-[#f6efe6] px-3 pb-28 pt-4 md:px-4 md:pb-8">
      <div className="mx-auto w-full max-w-6xl border-4 border-[#5c1c10] bg-[#7F2A18] text-[#F8E7D3] md:border-8">
        <div className="flex flex-col items-center gap-4 border-b-4 border-[#5c1c10] bg-[#5c1c10] px-4 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-head text-sm uppercase tracking-[0.2em] text-accent">Kiln orders</p>
            <p className="break-words font-head text-2xl sm:text-3xl">Tell us the load and the site.</p>
          </div>
          <EnquiryButton className="rounded-full bg-accent px-7 py-3 font-bold text-primary shadow-md transition hover:brightness-95 active:scale-95">Enquiry Now</EnquiryButton>
        </div>
        <div className="grid grid-cols-1 gap-8 px-4 py-8 text-center md:grid-cols-2 md:text-left lg:grid-cols-4">
          <div>
            <p className="font-head text-2xl text-white">{c.name}</p>
            <p className="mt-1 text-accent">{site.short}</p>
            <div className="mt-4 flex justify-center gap-2 md:justify-start">
              <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border-2 border-accent bg-[#25D366] text-white"><WhatsAppIcon className="h-6 w-6" /></a>
              <a href={`tel:+91${c.phones[0].number}`} aria-label="Call" className="grid h-11 w-11 place-items-center rounded-full border-2 border-accent bg-accent text-primary"><PhoneIcon className="h-5 w-5" /></a>
            </div>
          </div>
          <div>
            <p className="mb-3 font-head text-lg text-accent">Pages</p>
            <ul className="space-y-2">{nav.map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <p className="mb-3 font-head text-lg text-accent">Bricks</p>
            <ul className="space-y-2">{site.list.items.map((i) => <li key={i.title}>{i.title}</li>)}</ul>
          </div>
          <div>
            <p className="mb-3 font-head text-lg text-accent">Yard</p>
            <ul className="space-y-3 text-sm">
              <li className="mx-auto flex w-full min-w-0 max-w-sm flex-col items-center gap-1 text-center md:mx-0 md:max-w-none md:flex-row md:items-start md:text-left"><PinIcon className="h-4 w-4 shrink-0 text-accent" /><span className="min-w-0 break-words"><span className="block font-head text-xs uppercase tracking-wide text-accent">Shop</span>{c.address}</span></li>
              <li className="mx-auto flex w-full min-w-0 max-w-sm flex-col items-center gap-1 text-center md:mx-0 md:max-w-none md:flex-row md:items-start md:text-left"><PinIcon className="h-4 w-4 shrink-0 text-accent" /><span className="min-w-0 break-words"><span className="block font-head text-xs uppercase tracking-wide text-accent">Permanent</span>{c.permanent}</span></li>
              {c.phones.map((p) => <li key={p.number} className="flex items-center justify-center gap-2 md:justify-start"><PhoneIcon className="h-4 w-4 shrink-0 text-accent" /><a href={`tel:+91${p.number}`}>+91 {p.number}</a></li>)}
              <li className="flex items-center justify-center gap-2 md:justify-start"><WhatsAppIcon className="h-4 w-4 shrink-0 text-accent" /><a href={`https://wa.me/91${c.whatsapp}`}>+91 {c.whatsapp}</a></li>
              {c.email && <li className="flex gap-2"><MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className="break-all" href={`mailto:${c.email}`}>{c.email}</a></li>}
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 border-t-4 border-[#5c1c10] px-4 py-4 text-center text-xs sm:flex-row sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} {c.name}</p>
          <p className="flex gap-4"><Link href="/terms-and-conditions">Terms</Link><Link href="/privacy-policy">Privacy</Link></p>
        </div>
      </div>
    </footer>
  );
}
