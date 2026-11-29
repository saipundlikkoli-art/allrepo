import { site } from "@/lib/site";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Motion";

export default function AddressBar() {
  const c = site.contact;
  return (
    <section aria-label="Address and contact" className="border-t-4 border-accent bg-primary text-white">
      <Reveal className="mx-auto grid max-w-6xl gap-6 px-4 pb-14 pt-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
        <div className="flex items-start gap-4">
          <PinIcon className="mt-1 h-9 w-9 shrink-0 text-accent" />
          <div className="min-w-0">
            <span className="inline-block rounded-md bg-accent px-3 py-0.5 text-sm font-extrabold text-primary">Address :</span>
            <p className="mt-2 font-head text-lg font-bold leading-snug sm:text-xl">{c.address}</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/20 pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <a href={`tel:+91${c.phones[0].number}`} className="flex items-center gap-3 text-xl font-bold transition hover:text-accent sm:text-2xl">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-primary"><PhoneIcon className="h-5 w-5" /></span>+91 {c.phones[0].number}
          </a>
          <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-xl font-bold transition hover:text-accent sm:text-2xl">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="h-6 w-6" /></span>+91 {c.whatsapp}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
