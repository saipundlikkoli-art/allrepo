import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import EnquiryForm from "@/components/EnquiryForm";
import { Reveal } from "@/components/Motion";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata = pageMeta("Contact Us", `Call, WhatsApp or send an enquiry to ${site.contact.name}. ${site.contact.address}`, "/contact");

export default function Contact() {
  const c = site.contact;
  return (
    <>
      <PageHeader title="Contact Us" sub="Call, WhatsApp or send an enquiry. We reply quickly." />
      <section className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-12 md:grid-cols-[0.9fr_1.1fr] md:py-16">
        <div className="space-y-3">
          <Reveal><div className="flex gap-3 bg-[#f3efe6] p-5"><PinIcon className="h-5 w-5 shrink-0 text-primary" /><div><h2 className="text-xs font-black uppercase tracking-[0.18em]">Shop address</h2><p>{c.address}</p><h2 className="mt-3 text-xs font-black uppercase tracking-[0.18em]">Permanent address</h2><p>{c.permanent}</p></div></div></Reveal>
          <Reveal delay={0.08}><div className="flex gap-3 bg-[#f3efe6] p-5"><PhoneIcon className="h-5 w-5 shrink-0" /><div><h2 className="text-xs font-black uppercase tracking-[0.18em]">Call</h2>{c.phones.map((p) => <p key={p.number}><a href={`tel:+91${p.number}`}>+91 {p.number}</a></p>)}</div></div></Reveal>
          <Reveal delay={0.16}><div className="flex gap-3 bg-[#f3efe6] p-5"><WhatsAppIcon className="h-5 w-5 shrink-0 text-[#128C7E]" /><div><h2 className="text-xs font-black uppercase tracking-[0.18em]">WhatsApp</h2><a href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer">+91 {c.whatsapp}</a></div></div></Reveal>
          {c.email && <Reveal delay={0.24}><div className="flex gap-3 bg-[#f3efe6] p-5"><MailIcon className="h-5 w-5 shrink-0" /><div><h2 className="text-xs font-black uppercase tracking-[0.18em]">Email</h2><a className="break-all" href={`mailto:${c.email}`}>{c.email}</a></div></div></Reveal>}
        </div>
        <Reveal>
          <div className="border-4 border-[#071833] bg-white p-6">
            <h2 className="mb-4 text-2xl font-black uppercase text-primary">Material enquiry</h2>
            <EnquiryForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
