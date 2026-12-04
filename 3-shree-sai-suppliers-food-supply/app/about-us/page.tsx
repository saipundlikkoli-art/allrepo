import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/Motion";
import { site } from "@/lib/site";

export const metadata = pageMeta("About Us", `About ${site.contact.name}. ${site.about[0]} ${site.area}.`, "/about-us");

export default function About() {
  return (
    <>
      <PageHeader title="About Us" sub={`${site.contact.name}: ${site.short}`} />
      <section className="mx-auto max-w-3xl px-4 py-14 text-center">
        <img src="/images/about.jpg" alt="Fresh fruit packed in crates" className="mx-auto h-72 w-full rounded-[2rem] object-cover" />
        <div className="mt-8 space-y-4 font-head text-xl leading-relaxed text-[#4b3a28]">
          {site.about.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}
          <Reveal><p className="italic text-[#8a5a2b]">{site.area}</p></Reveal>
        </div>
      </section>
      <section className="bg-[#f3e6c8]/70 px-4 py-12">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {site.highlights.map((h) => (
            <div key={h.title} className="text-center">
              <h2 className="font-head text-2xl text-primary">{h.title}</h2>
              <p className="mt-2 text-[#5c4632]">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
