import { site } from "@/lib/site";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export default function AddressBar() {
  const c = site.contact;
  return (
    <section aria-label="Address and contact" className="bg-[#111827] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 border-l-8 border-accent px-4 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <PinIcon className="mt-1 h-5 w-5 shrink-0 text-accent" />
          <p className="max-w-xl text-sm uppercase leading-relaxed tracking-wide text-white/80"><span className="block text-accent">Shop</span>{c.address}<span className="mt-3 block text-accent">Permanent</span>{c.permanent}</p>
        </div>
        <div className="flex flex-wrap gap-6">
          <a href={`tel:+91${c.phones[0].number}`} className="flex items-center gap-2 text-2xl font-black text-accent"><PhoneIcon className="h-5 w-5" /> +91 {c.phones[0].number}</a>
          <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-lg font-bold text-white"><WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> +91 {c.whatsapp}</a>
        </div>
      </div>
    </section>
  );
}
