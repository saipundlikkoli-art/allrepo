"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";

export default function Faq() {
  const [o, setO] = useState<number | null>(0);
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: site.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section className="bg-[#fffaf3] px-4 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center font-head text-4xl text-primary">From the counter</h2>
        <div className="mt-8 space-y-6">
          {site.faqs.map((f, i) => (
            <div key={f.q} className="border-b border-[#ead9b8] pb-4">
              <button onClick={() => setO(o === i ? null : i)} aria-expanded={o === i} className="flex w-full items-baseline justify-between gap-4 text-left">
                <span className="font-head text-2xl text-primary">{f.q}</span>
                <span className="font-head text-accent">{o === i ? "close" : "open"}</span>
              </button>
              <AnimatePresence initial={false}>
                {o === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="mt-2 font-head text-lg italic leading-relaxed text-[#5c4632]">{f.a}</p>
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
