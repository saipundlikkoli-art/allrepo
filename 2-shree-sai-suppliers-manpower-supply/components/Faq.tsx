"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";

export default function Faq() {
  const [o, setO] = useState<number | null>(0);
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: site.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-extrabold text-primary md:text-4xl">Questions teams ask</h2>
        <p className="mt-2 text-slate-500">Headcount, trades and how fast a crew can start.</p>
      </div>
      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {site.faqs.map((f, i) => (
          <div key={f.q} className="overflow-hidden rounded-3xl bg-soft">
            <button onClick={() => setO(o === i ? null : i)} aria-expanded={o === i} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-primary">
              <span>{f.q}</span>
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg ${o === i ? "bg-accent text-white" : "bg-white text-primary"}`}>{o === i ? "–" : "+"}</span>
            </button>
            <AnimatePresence initial={false}>
              {o === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="px-5 pb-5 text-slate-600">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
