import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/Motion";
import { site } from "@/lib/site";
import EnquiryButton from "@/components/EnquiryButton";
import { ArrowIcon } from "@/components/Icons";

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
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[2fr_3fr]">
        <Reveal>
          <img src="/images/managing-director.jpg" alt="Mr. Pundlik Koli, Managing Director" className="mx-auto h-[28rem] w-full max-w-sm border-b-4 border-accent object-cover object-top shadow-lg" />
        </Reveal>
        <div className="space-y-5">
          <Reveal>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">Managing Director</p>
            <h2 className="mt-2 text-3xl font-black uppercase leading-tight text-[#071833] md:text-4xl">13+ Years of Building Trust &amp; Supplying Quality Materials</h2>
          </Reveal>
          <Reveal>
            <p className="text-xl font-black text-[#071833]">Mr. Pundlik Koli</p>
            <p className="text-sm font-bold uppercase tracking-wider text-slate-500">Managing Director</p>
          </Reveal>
          <Reveal>
            <blockquote className="border-l-4 border-accent pl-4 text-lg italic text-slate-800">&ldquo;Quality material is the true foundation of every strong and lasting building.&rdquo;</blockquote>
          </Reveal>
          <Reveal className="space-y-4 leading-relaxed text-slate-700">
            <p>With over 13 years of experience in the construction supply industry, Mr. Pundlik Koli has built a trusted one-stop hub for all types of building materials. From basic essentials like cement, steel, sand, bricks, and aggregates to complete construction supplies, he ensures every product meets high quality standards.</p>
            <p>Understanding how important time and quality are on a construction site, he runs the business on three simple rules: Genuine Quality, Fair Pricing, and On-Time Delivery. Under his guidance, our team supports both homeowners and big contractors with reliable materials for every project.</p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: "🏆", text: "13+ Years of Industry Experience" },
              { icon: "🧱", text: "All Building Materials Under One Roof" },
              { icon: "🚚", text: "100% Genuine & Timely Site Delivery" },
            ].map((h, i) => (
              <Reveal key={h.text} delay={i * 0.1} className="border-t-4 border-accent bg-slate-50 p-4 text-center shadow-sm">
                <div className="text-3xl" aria-hidden>{h.icon}</div>
                <p className="mt-2 text-sm font-bold text-[#071833]">{h.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <EnquiryButton item="Material Inquiry" className="inline-flex items-center gap-2 bg-primary px-6 py-3 font-black uppercase tracking-wide text-white transition hover:opacity-90">
              Contact for Material Inquiry <ArrowIcon className="h-5 w-5" />
            </EnquiryButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
