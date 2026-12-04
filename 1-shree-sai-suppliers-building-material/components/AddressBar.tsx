import { site } from "@/lib/site";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export default function AddressBar() {
  const c = site.contact;
  return (
    <section aria-label="Address and contact" className="border-y-4 border-[#071833] bg-[#e7e0d2] text-[#071833]">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[1.4fr_auto] md:items-center">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#071833] text-accent"><PinIcon className="h-6 w-6" /></span>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em]">Shop address</p>
            <p className="mt-1 font-head text-lg font-bold leading-snug">{c.address}</p>
            <p className="mt-3 text-xs font-black uppercase tracking-[0.2em]">Permanent address</p>
            <p className="mt-1 font-head text-lg font-bold leading-snug">{c.permanent}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`tel:+91${c.phones[0].number}`} className="flex items-center gap-2 rounded-full bg-[#071833] px-5 py-3 font-bold text-white shadow-sm"><PhoneIcon className="h-4 w-4 text-accent" /> +91 {c.phones[0].number}</a>
          <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-bold text-white shadow-sm"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
