import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/Motion";
import { site } from "@/lib/site";

export const metadata = pageMeta("Privacy Policy", `Privacy Policy of ${site.contact.name}.`, "/privacy-policy");
const n = site.contact.name;
const sections: [string, string][] = [
  ["What we collect", "Only what you give us: your name, phone number and message when you send an enquiry or contact us by call or WhatsApp."],
  ["How we use it", "To reply to your enquiry, prepare a quotation and deliver your order. We do not sell your information."],
  ["Enquiry form", "The enquiry form opens WhatsApp with your message. It is sent through WhatsApp, and this website does not store it."],
  ["Sharing", "We share details only with people who help us serve you, such as delivery partners, or when the law requires it."],
  ["Cookies", "This website does not use advertising or tracking cookies."],
  ["Your choices", "You can ask us to stop contacting you or to delete your details at any time using the Contact page."],
  ["Contact", `For privacy questions, contact ${n} using the details on the Contact page.`]
];

export default function Page() {
  return (
    <>
      <PageHeader title="Privacy Policy" sub="Last updated: 28 November 2026" />
      <article className="mx-auto max-w-3xl space-y-7 px-4 py-12 md:py-16 leading-relaxed text-slate-700">
        {sections.map(([h, t]) => <Reveal key={h}><section><h2 className="text-xl font-bold text-primary">{h}</h2><p className="mt-1">{t}</p></section></Reveal>)}
      </article>
    </>
  );
}
