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
      <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <Reveal>
          <h2 className="text-3xl font-bold text-primary md:text-4xl">{site.list.title}</h2>
          <p className="mb-10 mt-2 max-w-xl text-lg text-slate-600">{site.list.sub}</p>
        </Reveal>
        <CardGrid items={site.list.items} />
      </section>
      <section className="bg-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:py-20 md:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl font-bold text-primary md:text-4xl">About {site.contact.name}</h2>
            <div className="mt-4 space-y-3 text-lg text-slate-700">{site.about.map((t) => <p key={t}>{t}</p>)}</div>
            <p className="mt-5 flex items-start gap-2 font-semibold text-primary"><PinIcon className="mt-1 h-5 w-5 shrink-0" />{site.area}</p>
            <Link href="/about-us" className="mt-6 inline-block border-b-2 border-accent pb-0.5 font-bold text-primary">Read more about us</Link>
          </Reveal>
          <Reveal delay={0.15}>
            <h3 className="text-2xl font-bold text-primary">How to order</h3>
            <ol className="mt-5 space-y-4">
              {site.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-xl bg-white p-4 shadow-sm">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent font-bold text-primary">{i + 1}</span>
                  <span><span className="block font-bold text-primary">{s.title}</span><span className="text-slate-600">{s.desc}</span></span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
      {site.extra && (
        <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <Reveal>
            <h2 className="text-3xl font-bold text-primary md:text-4xl">{site.extra.title}</h2>
            <p className="mb-10 mt-2 text-lg text-slate-600">{site.extra.sub}</p>
          </Reveal>
          <CardGrid items={site.extra.items} cta="Ask about this" />
        </section>
      )}
      <Faq />
      <section className="bg-primary text-white">
        <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-4 py-14">
          <h2 className="max-w-xl text-3xl font-bold">Tell us what you need. We will send a quote.</h2>
          <EnquiryButton className="rounded-full bg-accent px-8 py-3.5 font-bold text-primary transition hover:brightness-95 active:scale-95">Enquiry Now</EnquiryButton>
        </Reveal>
      </section>
    </>
  );
}
