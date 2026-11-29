import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import EnquiryForm from "@/components/EnquiryForm";
import { Reveal } from "@/components/Motion";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata = pageMeta("Contact Us", `Call, WhatsApp or send an enquiry to ${site.contact.name}. ${site.contact.address}`, "/contact");

export default function Contact() {
  const c = site.contact;
  const row = "flex gap-3 sm:gap-4 [&>div]:min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
  const ic = "grid h-11 w-11 shrink-0 place-items-center rounded-full";
  return (
    <>
      <PageHeader title="Contact Us" sub="Call, WhatsApp or send an enquiry. We reply quickly." />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:py-16 md:grid-cols-2">
        <div className="space-y-4">
          <Reveal><div className={row}><span className={`${ic} bg-primary text-accent`}><PinIcon className="h-5 w-5" /></span><div><h2 className="font-bold text-primary">Address</h2><p className="text-slate-700">{c.address}</p></div></div></Reveal>
          <Reveal delay={0.08}><div className={row}><span className={`${ic} bg-accent text-primary`}><PhoneIcon className="h-5 w-5" /></span><div><h2 className="font-bold text-primary">Call us</h2>{c.phones.map((p) => <p key={p.number}><a className="text-slate-700 hover:underline" href={`tel:+91${p.number}`}>{p.label}: +91 {p.number}</a></p>)}</div></div></Reveal>
          <Reveal delay={0.16}><div className={row}><span className={`${ic} bg-[#25D366] text-white`}><WhatsAppIcon className="h-6 w-6" /></span><div><h2 className="font-bold text-primary">WhatsApp</h2><a className="text-slate-700 hover:underline" href={`https://wa.me/91${c.whatsapp}`} target="_blank" rel="noreferrer">+91 {c.whatsapp}</a></div></div></Reveal>
          {c.email && <Reveal delay={0.24}><div className={row}><span className={`${ic} bg-primary text-accent`}><MailIcon className="h-5 w-5" /></span><div><h2 className="font-bold text-primary">Email</h2><a className="break-all text-slate-700 hover:underline" href={`mailto:${c.email}`}>{c.email}</a></div></div></Reveal>}
        </div>
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
            <h2 className="mb-4 font-head text-2xl font-bold text-primary">Enquiry Now</h2>
            <EnquiryForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
