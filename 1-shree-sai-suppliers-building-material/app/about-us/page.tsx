import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/Motion";
import { site } from "@/lib/site";
import ManagingDirector from "@/components/ManagingDirector";

export const metadata = pageMeta("About Us", `About ${site.contact.name}. ${site.about[0]} ${site.area}.`, "/about-us");

export default function About() {
  return (
    <>
      <PageHeader title="About Us" sub={`${site.contact.name}: ${site.short}`} />
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
        <img src="/images/about.jpg" alt="Building materials at the yard" className="h-80 w-full object-cover" />
        <div className="space-y-4 text-lg leading-relaxed text-slate-700">
          {site.about.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}
          <Reveal><p className="text-xs font-black uppercase tracking-[0.2em] text-primary">{site.area}</p></Reveal>
        </div>
      </section>
      <section className="bg-[#071833] text-white">
        <div className="mx-auto grid max-w-6xl md:grid-cols-3">
          {site.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.1} className="border-t-4 border-accent p-6">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-accent">0{i + 1}</p>
              <h2 className="mt-2 text-2xl font-black uppercase">{h.title}</h2>
              <p className="mt-2 text-white/75">{h.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <ManagingDirector />
    </>
  );
}
