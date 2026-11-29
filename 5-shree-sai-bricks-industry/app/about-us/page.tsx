import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/Motion";
import { site } from "@/lib/site";

export const metadata = pageMeta("About Us", `About ${site.contact.name}. ${site.about[0]} ${site.area}.`, "/about-us");

export default function About() {
  return (
    <>
      <PageHeader title="About Us" sub={`${site.contact.name}: ${site.short}`} />
      <section className="px-4 py-10">
        <div className="mx-auto grid max-w-6xl border-8 border-[#7F2A18] bg-white md:grid-cols-2">
          <img src="/images/card-1.jpg" alt="A red brick wall" className="h-80 w-full object-cover md:h-full" />
          <div className="space-y-4 p-6 font-head text-xl leading-relaxed text-stone-800 md:p-10">
            {site.about.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}
            <Reveal><p className="text-base font-bold uppercase tracking-wide text-primary">{site.area}</p></Reveal>
          </div>
        </div>
        <div className="mx-auto mt-6 grid max-w-6xl gap-4 md:grid-cols-3">
          {site.highlights.map((h) => (
            <div key={h.title} className="border-4 border-[#7F2A18] bg-[#fffaf4] p-5">
              <h2 className="font-head text-2xl text-primary">{h.title}</h2>
              <p className="mt-2 text-stone-600">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
