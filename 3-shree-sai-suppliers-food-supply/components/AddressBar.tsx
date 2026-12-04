import { site } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function AddressBar() {
  const c = site.contact;
  return (
    <section aria-label="Address and contact" className="bg-[#fffaf3] px-4 py-12">
      <div className="mx-auto max-w-3xl border border-[#ead9b8] bg-white px-6 py-8 text-center">
        <p className="font-head text-sm italic text-[#8a5a2b]">Shop address</p>
        <p className="mt-3 font-head text-2xl leading-snug text-primary">{c.address}</p>
        <p className="mt-5 font-head text-sm italic text-[#8a5a2b]">Permanent address</p>
        <p className="mt-3 font-head text-2xl leading-snug text-primary">{c.permanent}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={`tel:+91${c.phones[0].number}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-semibold text-[#F6E7C1]"><PhoneIcon className="h-4 w-4" /> +91 {c.phones[0].number}</a>
          <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#25D366] px-5 py-2.5 font-semibold text-[#128C7E]"><WhatsAppIcon className="h-5 w-5" /> +91 {c.whatsapp}</a>
        </div>
      </div>
    </section>
  );
}
