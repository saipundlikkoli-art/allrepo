import { site } from "@/lib/site";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export default function AddressBar() {
  const c = site.contact;
  return (
    <section aria-label="Address and contact" className="bg-soft px-4 py-10">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
        <div className="rounded-[1.5rem] bg-white p-5 shadow-sm">
          <PinIcon className="h-6 w-6 text-accent" />
          <p className="mt-3 text-sm font-semibold text-slate-500">Shop address</p>
          <p className="mt-1 font-semibold leading-snug text-primary">{c.address}</p>
          <p className="mt-3 text-sm font-semibold text-slate-500">Permanent address</p>
          <p className="mt-1 font-semibold leading-snug text-primary">{c.permanent}</p>
        </div>
        <a href={`tel:+91${c.phones[0].number}`} className="rounded-[1.5rem] bg-primary p-5 text-white shadow-sm">
          <PhoneIcon className="h-6 w-6 text-accent" />
          <p className="mt-3 text-sm text-white/70">Call the desk</p>
          <p className="mt-1 text-2xl font-extrabold">+91 {c.phones[0].number}</p>
        </a>
        <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="rounded-[1.5rem] bg-white p-5 shadow-sm">
          <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
          <p className="mt-3 text-sm font-semibold text-slate-500">WhatsApp</p>
          <p className="mt-1 text-2xl font-extrabold text-primary">+91 {c.whatsapp}</p>
        </a>
      </div>
    </section>
  );
}
