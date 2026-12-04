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
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-2 md:py-16">
        <div className="grid gap-4">
          <Reveal><a href={`tel:+91${c.phones[0].number}`} className="block rounded-[1.75rem] bg-primary p-6 text-white"><PhoneIcon className="h-6 w-6 text-accent" /><p className="mt-3 text-sm text-white/70">Call</p><p className="text-2xl font-extrabold">+91 {c.phones[0].number}</p></a></Reveal>
          <Reveal delay={0.08}><a href={`https://wa.me/91${c.whatsapp}`} className="block rounded-[1.75rem] bg-soft p-6 text-primary"><WhatsAppIcon className="h-6 w-6 text-[#25D366]" /><p className="mt-3 text-sm">WhatsApp</p><p className="text-2xl font-extrabold">+91 {c.whatsapp}</p></a></Reveal>
          <Reveal delay={0.16}><div className="rounded-[1.75rem] border border-slate-200 bg-white p-6"><PinIcon className="h-6 w-6 text-accent" /><h2 className="mt-3 font-bold text-primary">Shop address</h2><p className="mt-1 text-slate-600">{c.address}</p><h2 className="mt-4 font-bold text-primary">Permanent address</h2><p className="mt-1 text-slate-600">{c.permanent}</p>{c.email && <p className="mt-3 flex items-center gap-2"><MailIcon className="h-4 w-4" /><a className="break-all" href={`mailto:${c.email}`}>{c.email}</a></p>}</div></Reveal>
        </div>
        <Reveal>
          <div className="rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-slate-200">
            <h2 className="mb-4 text-2xl font-extrabold text-primary">Ask for a crew</h2>
            <EnquiryForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
