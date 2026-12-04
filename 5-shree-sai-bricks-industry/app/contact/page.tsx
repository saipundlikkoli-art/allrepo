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
      <section className="px-4 py-10">
        <div className="mx-auto grid max-w-6xl border-8 border-[#7F2A18] bg-white md:grid-cols-2">
          <div className="space-y-5 border-b-4 border-[#7F2A18] p-6 md:border-b-0 md:border-r-4">
            <h2 className="font-head text-3xl text-primary">The yard</h2>
            <p className="flex gap-3"><PinIcon className="mt-1 h-5 w-5 shrink-0 text-primary" /><span><span className="block text-xs font-bold uppercase tracking-wide text-primary">Shop address</span>{c.address}</span></p>
            <p className="flex gap-3"><PinIcon className="mt-1 h-5 w-5 shrink-0 text-primary" /><span><span className="block text-xs font-bold uppercase tracking-wide text-primary">Permanent address</span>{c.permanent}</span></p>
            {c.phones.map((p) => <p key={p.number} className="flex gap-3 font-bold"><PhoneIcon className="mt-1 h-5 w-5 shrink-0" /><a href={`tel:+91${p.number}`}>+91 {p.number}</a></p>)}
            <p className="flex gap-3"><WhatsAppIcon className="mt-1 h-5 w-5 shrink-0 text-[#128C7E]" /><a href={`https://wa.me/91${c.whatsapp}`}>+91 {c.whatsapp}</a></p>
            {c.email && <p className="flex gap-3"><MailIcon className="mt-1 h-5 w-5 shrink-0" /><a className="break-all" href={`mailto:${c.email}`}>{c.email}</a></p>}
          </div>
          <div className="bg-[#fffaf4] p-6">
            <h2 className="mb-4 font-head text-3xl text-primary">Brick enquiry</h2>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
