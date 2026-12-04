import { site } from "@/lib/site";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export default function AddressBar() {
  const c = site.contact;
  return (
    <section aria-label="Address and contact" className="bg-[#f6efe6] px-4 py-8">
      <div className="mx-auto grid max-w-6xl border-4 border-[#7F2A18] bg-white md:grid-cols-[1.5fr_1fr]">
        <div className="flex gap-4 p-5">
          <PinIcon className="mt-1 h-7 w-7 shrink-0 text-primary" />
          <div>
            <p className="font-head text-sm uppercase tracking-[0.18em] text-[#8a5a2b]">Shop address</p>
            <p className="mt-1 font-head text-xl leading-snug text-primary">{c.address}</p>
            <p className="mt-3 font-head text-sm uppercase tracking-[0.18em] text-[#8a5a2b]">Permanent address</p>
            <p className="mt-1 font-head text-xl leading-snug text-primary">{c.permanent}</p>
          </div>
        </div>
        <div className="grid border-t-4 border-[#7F2A18] sm:grid-cols-2 md:border-l-4 md:border-t-0">
          <a href={`tel:+91${c.phones[0].number}`} className="flex items-center gap-2 p-5 font-bold text-primary"><PhoneIcon className="h-5 w-5" /> +91 {c.phones[0].number}</a>
          <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 border-t-4 border-[#7F2A18] bg-[#7F2A18] p-5 font-bold text-accent sm:border-l-4 sm:border-t-0"><WhatsAppIcon className="h-5 w-5" /> +91 {c.whatsapp}</a>
        </div>
      </div>
    </section>
  );
}
