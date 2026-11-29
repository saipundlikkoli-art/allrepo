import { site } from "@/lib/site";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export default function TopBar() {
  const c = site.contact;
  return (
    <div className="hidden bg-primary text-xs text-white/85 md:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
        <span className="flex items-center gap-2"><PinIcon className="h-3.5 w-3.5 text-accent" />{site.area}</span>
        <span className="flex items-center gap-5">
          <a href={`tel:+91${c.phones[0].number}`} className="flex items-center gap-1.5 transition hover:text-accent"><PhoneIcon className="h-3.5 w-3.5" /> +91 {c.phones[0].number}</a>
          <a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition hover:text-accent"><WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp</a>
        </span>
      </div>
    </div>
  );
}
