import Link from "next/link";
import { site } from "@/lib/site";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Faq from "@/components/Faq";
import CardGrid from "@/components/CardGrid";
import { Reveal } from "@/components/Motion";
import EnquiryButton from "@/components/EnquiryButton";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-accent">What moves</p>
          <h2 className="mt-2 text-4xl font-black uppercase text-primary">{site.list.title}</h2>
          <p className="mb-10 mt-2 max-w-xl text-lg text-slate-600">{site.list.sub}</p>
        </Reveal>
        <CardGrid items={site.list.items} />
      </section>
      <section className="bg-[#0b1220] text-white">
        <div className="mx-auto grid max-w-6xl md:grid-cols-5">
          <img src="/images/about.jpg" alt="Cargo being loaded onto a tempo truck" className="h-full min-h-[320px] w-full object-cover md:col-span-2" />
          <div className="px-6 py-12 md:col-span-3 md:px-10">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-accent">Fleet owner</p>
            <h2 className="mt-2 text-4xl font-black uppercase">About {site.contact.name}</h2>
            <div className="mt-4 space-y-3 text-lg text-white/75">{site.about.map((t) => <p key={t}>{t}</p>)}</div>
            <p className="mt-4 text-sm font-bold uppercase tracking-wide text-accent">{site.area}</p>
            <Link href="/about-us" className="mt-6 inline-block border border-accent px-5 py-2 text-sm font-black uppercase tracking-widest text-accent">Company note</Link>
          </div>
        </div>
        <ol className="mx-auto grid max-w-6xl border-t border-white/10 md:grid-cols-3">
          {site.steps.map((s, i) => (
            <li key={s.title} className="border-white/10 px-6 py-6 md:border-r last:border-r-0">
              <p className="text-xs font-black tracking-[0.25em] text-accent">STEP {String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 text-xl font-black uppercase">{s.title}</p>
              <p className="mt-1 text-sm text-white/70">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>
      {site.extra && (
        <section className="bg-[#eef1f4] px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="text-xs font-black uppercase tracking-[0.28em] text-accent">On the road</p>
              <h2 className="mt-2 text-4xl font-black uppercase text-primary">{site.extra.title}</h2>
              <p className="mb-10 mt-2 text-lg text-slate-600">{site.extra.sub}</p>
            </Reveal>
            <CardGrid items={site.extra.items} cta="Ask about this" />
          </div>
        </section>
      )}
      <Faq />
      <section className="bg-accent text-[#0b1220]">
        <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-4 py-10">
          <h2 className="max-w-xl text-3xl font-black uppercase">Goods, weight, route. We confirm the truck.</h2>
          <EnquiryButton className="bg-[#0b1220] px-8 py-3.5 font-black uppercase tracking-widest text-accent">Book a truck</EnquiryButton>
        </Reveal>
      </section>
    </>
  );
}
