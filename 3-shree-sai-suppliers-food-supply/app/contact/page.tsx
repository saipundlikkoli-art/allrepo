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
      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 md:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-5 font-head text-lg text-primary">
          <p className="italic text-[#8a5a2b]">Write, call, or send the list on WhatsApp.</p>
          <p className="flex gap-3"><PinIcon className="mt-1 h-5 w-5 shrink-0" /><span><span className="block text-sm italic text-[#8a5a2b]">Shop address</span>{c.address}</span></p>
          <p className="flex gap-3"><PinIcon className="mt-1 h-5 w-5 shrink-0" /><span><span className="block text-sm italic text-[#8a5a2b]">Permanent address</span>{c.permanent}</span></p>
          {c.phones.map((p) => <p key={p.number} className="flex gap-3"><PhoneIcon className="mt-1 h-5 w-5 shrink-0" /><a href={`tel:+91${p.number}`}>+91 {p.number}</a></p>)}
          <p className="flex gap-3"><WhatsAppIcon className="mt-1 h-5 w-5 shrink-0 text-[#128C7E]" /><a href={`https://wa.me/91${c.whatsapp}`}>+91 {c.whatsapp}</a></p>
          {c.email && <p className="flex gap-3"><MailIcon className="mt-1 h-5 w-5 shrink-0" /><a className="break-all" href={`mailto:${c.email}`}>{c.email}</a></p>}
        </div>
        <div className="rounded-[2rem] border border-[#ead9b8] bg-white p-6">
          <h2 className="mb-4 font-head text-3xl text-primary">Place an order</h2>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
