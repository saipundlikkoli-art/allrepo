import Link from "next/link";
import { site } from "@/lib/site";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Faq from "@/components/Faq";
import CardGrid from "@/components/CardGrid";
import { Reveal } from "@/components/Motion";
import EnquiryButton from "@/components/EnquiryButton";
import { PinIcon } from "@/components/Icons";
import { onlyHome } from "@/lib/preview";
import ManagingDirector from "@/components/ManagingDirector";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-primary">On the yard</p>
          <h2 className="mt-2 text-4xl font-black uppercase text-primary">{site.list.title}</h2>
          <p className="mb-10 mt-3 max-w-xl text-lg text-slate-600">{site.list.sub}</p>
        </Reveal>
        <CardGrid items={site.list.items} />
      </section>
      <section className="bg-[#e7e0d2]">
        <div className="mx-auto grid max-w-6xl md:grid-cols-2">
          <img src="/images/about.jpg" alt="Cement, steel, tiles and pipes ready for delivery" className="h-full min-h-[360px] w-full object-cover" />
          <Reveal className="px-6 py-12 md:px-12">
            <p className="text-xs font-black uppercase tracking-[0.22em]">The supplier</p>
            <h2 className="mt-2 text-3xl font-black uppercase text-primary md:text-4xl">About {site.contact.name}</h2>
            <div className="mt-4 space-y-3 text-lg text-slate-700">{site.about.map((t) => <p key={t}>{t}</p>)}</div>
            <p className="mt-5 flex items-start gap-2 font-bold text-primary"><PinIcon className="mt-1 h-5 w-5 shrink-0" />{site.area}</p>
            {onlyHome ? <span className="mt-6 inline-block cursor-default rounded-full bg-primary/40 px-6 py-2.5 font-bold uppercase tracking-wide text-white">Read more</span> : <Link href="/about-us" className="mt-6 inline-block rounded-full bg-primary px-6 py-2.5 font-bold uppercase tracking-wide text-white shadow-sm">Read more</Link>}
          </Reveal>
        </div>
      </section>
      <ManagingDirector />
      <section className="bg-[#071833] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h3 className="text-xs font-black uppercase tracking-[0.22em] text-accent">How a load is booked</h3>
          <ol className="mt-6 grid gap-px bg-white/10 md:grid-cols-3">
            {site.steps.map((s, i) => (
              <li key={s.title} className="bg-[#071833] p-5">
                <span className="text-3xl font-black text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-lg font-black uppercase">{s.title}</p>
                <p className="mt-1 text-sm text-white/70">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {site.extra && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <h2 className="text-3xl font-black uppercase text-primary">{site.extra.title}</h2>
            <p className="mb-10 mt-2 text-lg text-slate-600">{site.extra.sub}</p>
          </Reveal>
          <CardGrid items={site.extra.items} cta="Ask about this" />
        </section>
      )}
      <Faq />
      <section className="bg-accent text-[#071833]">
        <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-4 py-10">
          <h2 className="max-w-xl text-3xl font-black uppercase">Share the quantity. We quote the load.</h2>
          <EnquiryButton className="rounded-full bg-[#071833] px-8 py-3.5 font-bold uppercase tracking-wide text-white shadow-md transition hover:opacity-90">Enquiry Now</EnquiryButton>
        </Reveal>
      </section>
    </>
  );
}
