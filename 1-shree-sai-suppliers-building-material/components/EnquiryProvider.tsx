"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { site } from "@/lib/site";
import EnquiryForm from "./EnquiryForm";
import { PhoneIcon } from "./Icons";

const Ctx = createContext<{ open: (item?: string) => void }>({ open: () => {} });
export const useEnquiry = () => useContext(Ctx);

export default function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ on: boolean; item: string }>({ on: false, item: "" });
  const open = useCallback((item = "") => setState({ on: true, item }), []);
  const close = () => setState((s) => ({ ...s, on: false }));
  useEffect(() => {
    if (!state.on) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [state.on]);
  const c = site.contact;
  return (
    <MotionConfig reducedMotion="user">
      <Ctx.Provider value={{ open }}>
        {children}
        <AnimatePresence>
          {state.on && (
            <motion.div className="fixed inset-0 z-[60] overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
              <div className="relative flex min-h-full items-center justify-center p-3 sm:p-4" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
              <motion.div role="dialog" aria-modal="true" aria-label="Enquiry" className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
                initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.97 }} transition={{ type: "spring", damping: 26, stiffness: 300 }}>
                <div className="flex items-start justify-between bg-primary px-5 py-4 text-white sm:px-6 sm:py-5">
                  <div>
                    <h2 className="text-2xl font-bold">Enquiry Now</h2>
                    <p className="text-sm text-white/75">{c.name}. We reply on WhatsApp.</p>
                  </div>
                  <button onClick={close} aria-label="Close" className="rounded-full p-1 text-2xl leading-none hover:bg-white/15">×</button>
                </div>
                <div className="p-5 sm:p-6">
                  <EnquiryForm key={state.item} item={state.item} onSent={() => setTimeout(close, 1200)} />
                  <a href={`tel:+91${c.phones[0].number}`} className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-primary"><PhoneIcon className="h-4 w-4" /> Prefer a call? +91 {c.phones[0].number}</a>
                </div>
              </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Ctx.Provider>
    </MotionConfig>
  );
}
