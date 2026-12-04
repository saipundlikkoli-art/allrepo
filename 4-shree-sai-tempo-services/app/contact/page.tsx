import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import EnquiryForm from "@/components/EnquiryForm";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata = pageMeta("Contact Us", `Call, WhatsApp or send an enquiry to ${site.contact.name}. ${site.contact.address}`, "/contact");

export default function Contact() {
  const c = site.contact;
  return (
    <>
      <PageHeader title="Contact Us" sub="Call, WhatsApp or send an enquiry. We reply quickly." />
      <section className="grid md:grid-cols-2">
        <div className="bg-[#0b1220] px-6 py-12 text-white md:px-12">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-accent">Dispatch desk</p>
          <p className="mt-4 flex gap-3 text-white/80"><PinIcon className="mt-1 h-5 w-5 shrink-0 text-accent" /><span><span className="block text-xs font-black uppercase tracking-[0.16em] text-accent">Shop address</span>{c.address}<span className="mt-3 block text-xs font-black uppercase tracking-[0.16em] text-accent">Permanent address</span>{c.permanent}</span></p>
          {c.phones.map((p) => <a key={p.number} href={`tel:+91${p.number}`} className="mt-6 flex items-center gap-2 text-3xl font-black text-accent"><PhoneIcon className="h-6 w-6" /> +91 {p.number}</a>)}
          <a href={`https://wa.me/91${c.whatsapp}`} className="mt-4 flex items-center gap-2 text-lg"><WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> +91 {c.whatsapp}</a>
          {c.email && <p className="mt-4 flex gap-2"><MailIcon className="h-5 w-5 text-accent" /><a className="break-all" href={`mailto:${c.email}`}>{c.email}</a></p>}
        </div>
        <div className="bg-white px-6 py-12 md:px-12">
          <h2 className="mb-4 text-2xl font-black uppercase text-primary">Book the load</h2>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
