import Link from "next/link";
import { site } from "@/lib/site";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Faq from "@/components/Faq";
import CardGrid from "@/components/CardGrid";
import { Reveal } from "@/components/Motion";
import EnquiryButton from "@/components/EnquiryButton";
import { PinIcon } from "@/components/Icons";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <Reveal>
          <h2 className="text-4xl font-extrabold text-primary">{site.list.title}</h2>
          <p className="mx-auto mb-10 mt-3 max-w-xl text-lg text-slate-600">{site.list.sub}</p>
        </Reveal>
        <CardGrid items={site.list.items} />
      </section>
      <section className="bg-white px-4 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold text-accent">The people desk</p>
            <h2 className="mt-2 text-4xl font-extrabold text-primary">About {site.contact.name}</h2>
            <div className="mt-4 space-y-3 text-lg text-slate-600">{site.about.map((t) => <p key={t}>{t}</p>)}</div>
            <p className="mt-5 flex items-start gap-2 font-semibold text-primary"><PinIcon className="mt-1 h-5 w-5 shrink-0 text-accent" />{site.area}</p>
            <Link href="/about-us" className="mt-6 inline-block rounded-full bg-primary px-6 py-2.5 font-bold text-white">Meet the team story</Link>
          </Reveal>
          <img src="/images/about.jpg" alt="Workers on a construction site" className="h-[440px] w-full rounded-[2.5rem] object-cover shadow-xl" />
        </div>
        <ol className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-3">
          {site.steps.map((s, i) => (
            <li key={s.title} className="rounded-[1.75rem] bg-soft p-6">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-lg font-extrabold text-white">{i + 1}</span>
              <p className="mt-4 text-xl font-bold text-primary">{s.title}</p>
              <p className="mt-1 text-slate-600">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>
      {site.extra && (
        <section className="bg-soft px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center">
              <h2 className="text-4xl font-extrabold text-primary">{site.extra.title}</h2>
              <p className="mx-auto mb-10 mt-2 max-w-xl text-lg text-slate-600">{site.extra.sub}</p>
            </Reveal>
            <CardGrid items={site.extra.items} cta="Ask about this" />
          </div>
        </section>
      )}
      <Faq />
      <section className="px-4 pb-16">
        <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 rounded-[2rem] bg-primary px-8 py-10 text-white">
          <h2 className="max-w-xl text-3xl font-extrabold">Share the work, the count and the dates.</h2>
          <EnquiryButton className="rounded-full bg-accent px-8 py-3.5 font-bold text-white">Enquiry Now</EnquiryButton>
        </Reveal>
      </section>
    </>
  );
}
