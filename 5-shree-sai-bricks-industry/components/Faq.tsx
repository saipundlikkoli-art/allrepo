"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";

export default function Faq() {
  const [o, setO] = useState<number | null>(0);
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: site.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section className="bg-[#f6efe6] px-4 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="mx-auto max-w-6xl">
        <h2 className="font-head text-4xl text-primary">Asked at the kiln</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {site.faqs.map((f, i) => (
            <div key={f.q} className="border-4 border-[#7F2A18] bg-[#fffaf4]">
              <button onClick={() => setO(o === i ? null : i)} aria-expanded={o === i} className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left font-head text-xl text-primary">
                <span>{f.q}</span>
                <span className="text-accent">{o === i ? "–" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {o === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="border-t-4 border-[#7F2A18] px-4 py-3 text-stone-700">{f.a}</p>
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
