"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";

export default function Faq() {
  const [o, setO] = useState<number | null>(0);
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: site.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h2 className="text-3xl font-bold text-primary md:text-4xl">Common questions</h2>
      <div className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
        {site.faqs.map((f, i) => (
          <div key={f.q}>
            <button onClick={() => setO(o === i ? null : i)} aria-expanded={o === i} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-primary transition hover:bg-soft">
              <span>{f.q}</span>
              <motion.span animate={{ rotate: o === i ? 45 : 0 }} className="text-2xl leading-none text-accent">+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {o === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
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
