import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/Motion";
import { site } from "@/lib/site";

export const metadata = pageMeta("Terms & Conditions", `Terms & Conditions of ${site.contact.name}.`, "/terms-and-conditions");
const n = site.contact.name;
const sections: [string, string][] = [
  ["Use of this website", `This website belongs to ${n}. By using it you agree to these terms.`],
  ["Information shown", "We try to keep details accurate, but products, services, availability and prices can change without notice. Final rates are confirmed in a written or WhatsApp quotation."],
  ["Orders and payment", "Orders are accepted after we confirm quantity, rate, payment terms and delivery details with you."],
  ["Delivery", "Delivery time depends on the order, distance and availability. We will tell you the expected time when we confirm the order."],
  ["Liability", `${n} is not liable for indirect loss from the use of this website or from delays outside our control.`],
  ["Changes to these terms", "We may update these terms. The latest version is always on this page."],
  ["Contact", "For any question about these terms, use the details on the Contact page."]
];

export default function Page() {
  return (
    <>
      <PageHeader title="Terms & Conditions" sub="Last updated: 28 November 2026" />
      <article className="mx-auto max-w-3xl space-y-7 px-4 py-12 md:py-16 leading-relaxed text-slate-700">
        {sections.map(([h, t]) => <Reveal key={h}><section><h2 className="text-xl font-bold text-primary">{h}</h2><p className="mt-1">{t}</p></section></Reveal>)}
      </article>
    </>
  );
}
