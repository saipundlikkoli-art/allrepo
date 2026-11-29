import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/Motion";
import { PinIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata = pageMeta("About Us", `About ${site.contact.name}. ${site.about[0]} ${site.area}.`, "/about-us");

export default function About() {
  return (
    <>
      <PageHeader title="About Us" sub={`${site.contact.name}: ${site.short}`} />
      <section className="mx-auto max-w-4xl space-y-5 px-4 py-12 md:py-16 text-lg leading-relaxed text-slate-700">
        {site.about.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}
        <Reveal><p className="flex items-start gap-2 font-semibold text-primary"><PinIcon className="mt-1 h-5 w-5 shrink-0" />{site.area}</p></Reveal>
      </section>
      <section className="bg-soft">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 py-12 md:py-16 md:grid-cols-3">
          {site.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border-t-4 border-accent bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-primary">{h.title}</h2>
                <p className="mt-2 text-slate-600">{h.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
