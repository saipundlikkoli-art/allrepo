"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";

export default function Faq() {
  const [o, setO] = useState<number | null>(0);
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: site.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section className="bg-[#f3efe6] px-4 py-14 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-primary">Before you order</p>
        <h2 className="mt-2 text-3xl font-black uppercase text-primary md:text-4xl">Site questions</h2>
        <div className="mt-8 border-t-4 border-primary">
          {site.faqs.map((f, i) => (
            <div key={f.q} className="border-b border-[#E65100]/15">
              <button onClick={() => setO(o === i ? null : i)} aria-expanded={o === i} className="flex w-full items-center gap-4 py-4 text-left">
                <span className="w-8 font-black text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-bold uppercase tracking-wide text-primary">{f.q}</span>
                <span className="text-xl text-primary">{o === i ? "–" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {o === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="pb-4 pl-12 text-slate-700">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
