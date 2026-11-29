import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/Motion";
import { site } from "@/lib/site";

export const metadata = pageMeta("About Us", `About ${site.contact.name}. ${site.about[0]} ${site.area}.`, "/about-us");

export default function About() {
  return (
    <>
      <PageHeader title="About Us" sub={`${site.contact.name}: ${site.short}`} />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <img src="/images/hero.jpg" alt="Crew ready for site work" className="h-96 w-full rounded-[2.5rem] object-cover" />
          <div className="space-y-4 text-lg leading-relaxed text-slate-700">
            {site.about.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}
            <Reveal><p className="font-semibold text-primary">{site.area}</p></Reveal>
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {site.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.08}>
              <div className="h-full rounded-[1.75rem] bg-soft p-6">
                <h2 className="text-xl font-extrabold text-primary">{h.title}</h2>
                <p className="mt-2 text-slate-600">{h.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
