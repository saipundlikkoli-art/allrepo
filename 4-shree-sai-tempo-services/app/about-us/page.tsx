import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/Motion";
import { site } from "@/lib/site";

export const metadata = pageMeta("About Us", `About ${site.contact.name}. ${site.about[0]} ${site.area}.`, "/about-us");

export default function About() {
  return (
    <>
      <PageHeader title="About Us" sub={`${site.contact.name}: ${site.short}`} />
      <section className="grid bg-[#0b1220] text-white md:grid-cols-2">
        <img src="/images/hero.jpg" alt="Tempo truck on the highway" className="h-80 w-full object-cover md:h-full" />
        <div className="space-y-4 px-6 py-12 text-lg text-white/80 md:px-12">
          {site.about.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}
          <Reveal><p className="text-xs font-black uppercase tracking-[0.25em] text-accent">{site.area}</p></Reveal>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-3">
        {site.highlights.map((h, i) => (
          <div key={h.title} className="border-l-4 border-accent bg-white p-5 shadow-sm">
            <p className="text-xs font-black tracking-[0.2em] text-accent">0{i + 1}</p>
            <h2 className="mt-1 text-xl font-black uppercase text-primary">{h.title}</h2>
            <p className="mt-2 text-slate-600">{h.desc}</p>
          </div>
        ))}
      </section>
    </>
  );
}
