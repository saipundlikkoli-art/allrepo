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
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <Reveal>
          <p className="font-head text-lg italic text-[#8a5a2b]">The godown list</p>
          <h2 className="font-head text-5xl text-primary">{site.list.title}</h2>
          <p className="mx-auto mb-10 mt-3 max-w-xl text-lg text-[#5c4632]">{site.list.sub}</p>
        </Reveal>
        <div className="text-left"><CardGrid items={site.list.items} /></div>
      </section>
      <section className="bg-[#f3e6c8]/60 px-4 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <img src="/images/about.jpg" alt="Rice, oil, spices and sugar for bulk kitchens" className="h-[420px] w-full rounded-[2rem] border-8 border-white object-cover" />
          <Reveal>
            <h2 className="font-head text-4xl text-primary">About {site.contact.name}</h2>
            <div className="mt-4 space-y-3 text-lg leading-relaxed text-[#4b3a28]">{site.about.map((t) => <p key={t}>{t}</p>)}</div>
            <p className="mt-4 font-head italic text-[#8a5a2b]">{site.area}</p>
            <Link href="/about-us" className="mt-6 inline-block font-head text-lg text-primary underline decoration-accent decoration-2 underline-offset-4">Read our story</Link>
          </Reveal>
        </div>
        <ol className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {site.steps.map((s, i) => (
            <li key={s.title} className="text-center">
              <p className="font-head text-5xl text-accent">{i + 1}</p>
              <p className="mt-2 font-head text-2xl text-primary">{s.title}</p>
              <p className="mt-1 text-[#5c4632]">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>
      {site.extra && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <Reveal className="text-center">
            <h2 className="font-head text-4xl text-primary">{site.extra.title}</h2>
            <p className="mx-auto mb-10 mt-2 max-w-xl text-lg text-[#5c4632]">{site.extra.sub}</p>
          </Reveal>
          <CardGrid items={site.extra.items} cta="Ask about this" />
        </section>
      )}
      <Faq />
      <section className="bg-primary px-4 py-16 text-center text-[#F6E7C1]">
        <Reveal>
          <p className="font-head text-lg italic text-accent">Today&apos;s order</p>
          <h2 className="mx-auto mt-2 max-w-2xl font-head text-4xl">Send the item list. We confirm rate and packing.</h2>
          <EnquiryButton className="mt-6 rounded-full bg-accent px-8 py-3.5 font-bold text-primary">Enquiry Now</EnquiryButton>
        </Reveal>
      </section>
    </>
  );
}
