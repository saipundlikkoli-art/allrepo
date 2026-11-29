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
      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl border-4 border-[#7F2A18] bg-[#fffaf4] p-5 md:p-8">
          <Reveal>
            <h2 className="font-head text-4xl text-primary">{site.list.title}</h2>
            <p className="mb-8 mt-2 max-w-xl text-lg text-stone-600">{site.list.sub}</p>
          </Reveal>
          <CardGrid items={site.list.items} />
        </div>
      </section>
      <section className="px-4 pb-6">
        <div className="mx-auto grid max-w-6xl border-8 border-[#7F2A18] bg-white md:grid-cols-2">
          <img src="/images/about.jpg" alt="Red clay, fly ash and cement bricks" className="h-full min-h-[340px] w-full object-cover" />
          <Reveal className="p-6 md:p-10">
            <p className="font-head text-sm uppercase tracking-[0.2em] text-[#8a5a2b]">The kiln</p>
            <h2 className="mt-2 font-head text-4xl text-primary">About {site.contact.name}</h2>
            <div className="mt-4 space-y-3 text-lg text-stone-700">{site.about.map((t) => <p key={t}>{t}</p>)}</div>
            <p className="mt-4 font-semibold text-primary">{site.area}</p>
            <Link href="/about-us" className="mt-6 inline-block border-4 border-primary px-5 py-2 font-bold text-primary">About the yard</Link>
          </Reveal>
        </div>
      </section>
      <section className="px-4 py-8">
        <ol className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {site.steps.map((s, i) => (
            <li key={s.title} className="border-4 border-[#7F2A18] bg-[#fffaf4] p-5">
              <p className="font-head text-3xl text-accent">{i + 1}</p>
              <p className="mt-1 font-head text-2xl text-primary">{s.title}</p>
              <p className="mt-1 text-stone-600">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>
      {site.extra && (
        <section className="mx-auto max-w-6xl px-4 py-10">
          <Reveal>
            <h2 className="font-head text-4xl text-primary">{site.extra.title}</h2>
            <p className="mb-8 mt-2 text-lg text-stone-600">{site.extra.sub}</p>
          </Reveal>
          <CardGrid items={site.extra.items} cta="Ask about this" />
        </section>
      )}
      <Faq />
      <section className="bg-[#7F2A18] text-[#F8E7D3]">
        <Reveal className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-4 py-10">
          <h2 className="max-w-xl font-head text-4xl">Quantity and site. We quote the load.</h2>
          <EnquiryButton className="bg-accent px-8 py-3.5 font-bold text-primary">Enquiry Now</EnquiryButton>
        </Reveal>
      </section>
    </>
  );
}
